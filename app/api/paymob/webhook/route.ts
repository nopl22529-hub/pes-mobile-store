import {NextResponse} from "next/server";import {prisma} from "@/lib/prisma";import {verifyHmac} from "@/lib/paymob";
export async function POST(req:Request){
 const u=new URL(req.url);const hmac=u.searchParams.get("hmac")||"";const body=await req.json();const obj=body.obj||body;
 if(!verifyHmac(obj,hmac)) return NextResponse.json({error:"invalid hmac"},{status:401});
 const merchantOrderId=obj?.order?.merchant_order_id||"";if(merchantOrderId){const order=await prisma.order.findUnique({where:{orderNumber:merchantOrderId}});if(order){const success=obj.success===true;await prisma.order.update({where:{id:order.id},data:{status:success?"paid":"cancelled",paymobOrderId:String(obj?.order?.id||order.paymobOrderId)}});if(success)await prisma.account.update({where:{id:order.accountId},data:{status:"sold"}});}}
 return NextResponse.json({ok:true});
}
