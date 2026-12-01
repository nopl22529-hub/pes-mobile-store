import {NextResponse} from "next/server";import {prisma} from "@/lib/prisma";import {verifyHmac} from "@/lib/paymob";
export async function GET(req:Request){
 const u=new URL(req.url);const q=Object.fromEntries(u.searchParams.entries());
 const obj:any={amount_cents:q.amount_cents,created_at:q.created_at,currency:q.currency,error_occured:q.error_occured,has_parent_transaction:q.has_parent_transaction,id:q.id,integration_id:q.integration_id,is_3d_secure:q.is_3d_secure,is_auth:q.is_auth,is_capture:q.is_capture,is_refunded:q.is_refunded,is_standalone_payment:q.is_standalone_payment,is_voided:q.is_voided,order:{id:q["order"]},owner:q.owner,pending:q.pending,source_data:{pan:q["source_data.pan"],sub_type:q["source_data.sub_type"],type:q["source_data.type"]},success:q.success};
 const ok=verifyHmac(obj,q.hmac||"");const merchantOrderId=q.merchant_order_id||"";
 if(ok&&merchantOrderId){const order=await prisma.order.findUnique({where:{orderNumber:merchantOrderId}});if(order){const success=q.success==="true";await prisma.order.update({where:{id:order.id},data:{status:success?"paid":"cancelled"}});if(success)await prisma.account.update({where:{id:order.accountId},data:{status:"sold"}});else await prisma.account.update({where:{id:order.accountId},data:{status:"available",reservedUntil:null}});}}
 const base=process.env.NEXT_PUBLIC_BASE_URL||"";return NextResponse.redirect(`${base}/order/${merchantOrderId||"unknown"}`);
}
