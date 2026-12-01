import {NextResponse} from "next/server";import bcrypt from "bcryptjs";import {createSession} from "@/lib/auth";import {prisma} from "@/lib/prisma";import {logAction} from "@/lib/audit";
export async function POST(req:Request){
 const b=await req.json();const email=(b.email||"").toLowerCase().trim();const pw=b.password||"";
 let user:any=null;try{user=await prisma.adminUser.findUnique({where:{email}})}catch{}
 if(!user){
  // First run: seed OWNER from env
  const adminEmail=(process.env.ADMIN_EMAIL||"").toLowerCase().trim();const hash=process.env.ADMIN_PASSWORD_HASH||"";
  const count=await prisma.adminUser.count().catch(()=>0);
  if(count===0&&adminEmail&&hash&&email===adminEmail&&bcrypt.compareSync(pw,hash)){
   user=await prisma.adminUser.create({data:{name:"المالك",email,passwordHash:hash,role:"OWNER",mustChangePassword:false,createdBy:"env-seed"}});
   await logAction(email,"admin.seeded_owner",email,"First OWNER created from env");
  } else return NextResponse.json({error:"بيانات دخول غلط"},{status:401});
 }
 if(!user.isActive) return NextResponse.json({error:"الحساب معطّل — كلّم المالك"},{status:403});
 if(!bcrypt.compareSync(pw,user.passwordHash)) return NextResponse.json({error:"بيانات دخول غلط"},{status:401});
 await prisma.adminUser.update({where:{id:user.id},data:{lastLoginAt:new Date()}});
 await createSession(user.email,user.role,user.name);
 await logAction(user.email,"admin.login",user.email,user.role);
 return NextResponse.json({ok:true,role:user.role,mustChangePassword:user.mustChangePassword});
}
