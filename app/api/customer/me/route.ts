import {NextResponse} from "next/server";import {prisma} from "@/lib/prisma";import {getCustomerSession} from "@/lib/customerAuth";
export async function GET(){
 const s=await getCustomerSession();if(!s) return NextResponse.json({customer:null});
 const c=await prisma.customer.findUnique({where:{id:s.customerId},select:{id:true,name:true,email:true,phone:true,isActive:true,createdAt:true}}).catch(()=>null);
 if(!c||!c.isActive) return NextResponse.json({customer:null});
 return NextResponse.json({customer:c});
}
