import {NextResponse} from "next/server";import bcrypt from "bcryptjs";import {prisma} from "@/lib/prisma";import {createCustomerSession} from "@/lib/customerAuth";
export async function POST(req:Request){
 const b=await req.json().catch(()=>({}));
 const email=(b.email||"").toLowerCase().trim();const password=b.password||"";
 const c=await prisma.customer.findUnique({where:{email}}).catch(()=>null);
 if(!c||!bcrypt.compareSync(password,c.passwordHash)) return NextResponse.json({error:"بيانات دخول غلط"},{status:401});
 if(!c.isActive) return NextResponse.json({error:"الحساب معطّل — كلّمنا واتساب"},{status:403});
 await createCustomerSession(c.id,c.email,c.name);
 return NextResponse.json({ok:true,customer:{id:c.id,name:c.name,email:c.email,phone:c.phone}});
}
