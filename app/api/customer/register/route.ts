import {NextResponse} from "next/server";import bcrypt from "bcryptjs";import {prisma} from "@/lib/prisma";import {createCustomerSession} from "@/lib/customerAuth";
export async function POST(req:Request){
 const b=await req.json().catch(()=>({}));
 const name=(b.name||"").trim();const email=(b.email||"").toLowerCase().trim();const password=b.password||"";const phone=(b.phone||"").trim();
 if(!name) return NextResponse.json({error:"اكتب الاسم"},{status:400});
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({error:"اكتب إيميل صحيح"},{status:400});
 if(password.length<8) return NextResponse.json({error:"كلمة السر لازم تكون 8 حروف على الأقل"},{status:400});
 const ex=await prisma.customer.findUnique({where:{email}}).catch(()=>null);
 if(ex) return NextResponse.json({error:"الإيميل ده مسجل قبل كده — سجّل دخول"},{status:400});
 const c=await prisma.customer.create({data:{name,email,phone,passwordHash:bcrypt.hashSync(password,10)}});
 await createCustomerSession(c.id,c.email,c.name);
 return NextResponse.json({ok:true,customer:{id:c.id,name:c.name,email:c.email,phone:c.phone}});
}
