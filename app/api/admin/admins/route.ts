import {NextResponse} from "next/server";import bcrypt from "bcryptjs";import {prisma} from "@/lib/prisma";import {getSession,hasRole} from "@/lib/auth";import {logAction} from "@/lib/audit";
async function guard(){const s=await getSession();return hasRole(s,["OWNER"])?s:null}
export async function GET(){const s=await guard();if(!s)return NextResponse.json({error:"للمالك فقط"},{status:403});
 const rows=await prisma.adminUser.findMany({orderBy:{createdAt:"asc"},select:{id:true,name:true,email:true,role:true,isActive:true,mustChangePassword:true,lastLoginAt:true,createdBy:true,createdAt:true}});
 return NextResponse.json({admins:rows});}
export async function POST(req:Request){const s=await guard();if(!s)return NextResponse.json({error:"للمالك فقط"},{status:403});const b=await req.json();
 if(!b.name||!b.email||!b.password||!["OWNER","ADMIN","MODERATOR"].includes(b.role))return NextResponse.json({error:"بيانات ناقصة"},{status:400});
 const email=String(b.email).toLowerCase().trim();
 const ex=await prisma.adminUser.findUnique({where:{email}});if(ex)return NextResponse.json({error:"الإيميل موجود قبل كده"},{status:409});
 const u=await prisma.adminUser.create({data:{name:b.name,email,passwordHash:bcrypt.hashSync(String(b.password),10),role:b.role,mustChangePassword:true,createdBy:s.email}});
 await logAction(s.email,"admin.created",email,`role=${b.role}`);return NextResponse.json({ok:true,id:u.id});}
export async function PUT(req:Request){const s=await guard();if(!s)return NextResponse.json({error:"للمالك فقط"},{status:403});const b=await req.json();
 const target=await prisma.adminUser.findUnique({where:{id:b.id}});if(!target)return NextResponse.json({error:"غير موجود"},{status:404});
 if(b.action==="reset_password"){if(!b.password)return NextResponse.json({error:"كلمة سر مطلوبة"},{status:400});await prisma.adminUser.update({where:{id:b.id},data:{passwordHash:bcrypt.hashSync(String(b.password),10),mustChangePassword:true}});await logAction(s.email,"admin.reset_password",target.email);return NextResponse.json({ok:true});}
 const data:any={};if(b.role)data.role=b.role;if(typeof b.isActive==="boolean")data.isActive=b.isActive;if(b.name)data.name=b.name;
 // Prevent demoting/disabling self or last OWNER
 if(target.email===s.email&&(data.role&&data.role!=="OWNER"||data.isActive===false))return NextResponse.json({error:"متقدرش تنزّل أو تعطّل نفسك"},{status:400});
 if(target.role==="OWNER"&&(data.role&&data.role!=="OWNER"||data.isActive===false)){const owners=await prisma.adminUser.count({where:{role:"OWNER",isActive:true}});if(owners<=1)return NextResponse.json({error:"لازم يفضل مالك واحد على الأقل"},{status:400});}
 await prisma.adminUser.update({where:{id:b.id},data});await logAction(s.email,"admin.updated",target.email,JSON.stringify(data));return NextResponse.json({ok:true});}
export async function DELETE(req:Request){const s=await guard();if(!s)return NextResponse.json({error:"للمالك فقط"},{status:403});const {id}=await req.json();
 const target=await prisma.adminUser.findUnique({where:{id}});if(!target)return NextResponse.json({error:"غير موجود"},{status:404});
 if(target.email===s.email)return NextResponse.json({error:"متقدرش تحذف نفسك"},{status:400});
 if(target.role==="OWNER"){const owners=await prisma.adminUser.count({where:{role:"OWNER"}});if(owners<=1)return NextResponse.json({error:"لازم يفضل مالك واحد على الأقل"},{status:400});}
 await prisma.adminUser.delete({where:{id}});await logAction(s.email,"admin.deleted",target.email);return NextResponse.json({ok:true});}
