import {NextResponse} from "next/server";import bcrypt from "bcryptjs";import {prisma} from "@/lib/prisma";import {getSession} from "@/lib/auth";import {logAction} from "@/lib/audit";
export async function POST(req:Request){const s=await getSession();if(!s)return NextResponse.json({error:"unauthorized"},{status:401});const b=await req.json();
 const u=await prisma.adminUser.findUnique({where:{email:s.email}});if(!u)return NextResponse.json({error:"غير موجود"},{status:404});
 if(!bcrypt.compareSync(b.currentPassword||"",u.passwordHash))return NextResponse.json({error:"كلمة السر الحالية غلط"},{status:400});
 if(!b.newPassword||String(b.newPassword).length<8)return NextResponse.json({error:"كلمة السر الجديدة 8 حروف على الأقل"},{status:400});
 await prisma.adminUser.update({where:{id:u.id},data:{passwordHash:bcrypt.hashSync(String(b.newPassword),10),mustChangePassword:false}});
 await logAction(s.email,"admin.change_password",s.email);return NextResponse.json({ok:true});}
