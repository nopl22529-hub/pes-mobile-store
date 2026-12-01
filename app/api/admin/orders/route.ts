import {NextResponse} from "next/server";import {prisma} from "@/lib/prisma";import {getSession,hasRole} from "@/lib/auth";import {logAction} from "@/lib/audit";import {applyDeliverySplit} from "@/lib/commissions";
export async function POST(req:Request){const s=await getSession();if(!s)return NextResponse.json({error:"unauthorized"},{status:401});const {orderId,action}=await req.json();
 if(action==="confirm_payment"&&!hasRole(s,["OWNER","ADMIN","MODERATOR"]))return NextResponse.json({error:"صلاحية غير كافية"},{status:403});
 if(action!=="confirm_payment"&&!hasRole(s,["OWNER","ADMIN"]))return NextResponse.json({error:"صلاحية غير كافية"},{status:403});
 const order=await prisma.order.findUnique({where:{id:orderId}});if(!order)return NextResponse.json({error:"not found"},{status:404});
 if(action==="confirm_payment"){await prisma.order.update({where:{id:orderId},data:{status:"paid",handledBy:order.handledBy||s.email}});await prisma.account.update({where:{id:order.accountId},data:{status:"sold"}});await logAction(s.email,"order.confirm_payment",order.orderNumber);}
 else if(action==="delivered"){await prisma.order.update({where:{id:orderId},data:{status:"delivered",handledBy:s.email}});await prisma.account.update({where:{id:order.accountId},data:{status:"sold"}});await applyDeliverySplit(orderId,s.email);await logAction(s.email,"order.delivered",order.orderNumber);}
 else if(action==="cancel"){await prisma.order.update({where:{id:orderId},data:{status:"cancelled"}});await prisma.account.update({where:{id:order.accountId},data:{status:"available",reservedUntil:null}});await logAction(s.email,"order.cancelled",order.orderNumber);}
 return NextResponse.json({ok:true});}
