import {NextResponse} from "next/server";import {prisma} from "@/lib/prisma";import {genOrderNumber} from "@/lib/helpers";import {getCustomerSession} from "@/lib/customerAuth";import {paymobEnabled,paymobAuth,paymobCreateOrder,paymobPaymentKey,integrationFor} from "@/lib/paymob";
export async function POST(req:Request){
 const b=await req.json();const {accountId,buyerName,buyerPhone,buyerEmail,paymentMethod,receiptUrl,notes}=b;
 if(!accountId||!buyerName||!buyerPhone||!paymentMethod) return NextResponse.json({error:"بيانات ناقصة"},{status:400});
 const acc=await prisma.account.findUnique({where:{id:accountId}});if(!acc) return NextResponse.json({error:"الحساب غير موجود"},{status:404});
 if(acc.reviewStatus!=="approved") return NextResponse.json({error:"الحساب غير متاح حاليًا"},{status:409});
 if(acc.status!=="available") return NextResponse.json({error:"الحساب غير متاح حاليًا"},{status:409});
 const cs=await getCustomerSession().catch(()=>null);
 if(cs&&acc.sellerId&&acc.sellerId===cs.customerId) return NextResponse.json({error:"مينفعش تشتري حسابك أنت"},{status:400});
 const orderNumber=genOrderNumber();const isManual=paymentMethod.startsWith("manual");
 const status=isManual?(receiptUrl?"payment_review":"pending_payment"):"pending_payment";
 const order=await prisma.order.create({data:{orderNumber,accountId,customerId:cs?.customerId||null,buyerName,buyerPhone,buyerEmail:buyerEmail||"",paymentMethod,status,amountEGP:acc.priceEGP,receiptUrl:receiptUrl||"",notes:notes||""}});
 await prisma.account.update({where:{id:accountId},data:{status:"reserved",reservedUntil:new Date(Date.now()+30*60*1000)}});
 if(!isManual&&paymobEnabled()){
  try{const token=await paymobAuth();const po=await paymobCreateOrder(token,acc.priceEGP*100,orderNumber);
   await prisma.order.update({where:{id:order.id},data:{paymobOrderId:String(po.id||"")}});
   const billing={apartment:"NA",email:buyerEmail||"buyer@example.com",floor:"NA",first_name:buyerName,street:"NA",building:"NA",phone_number:buyerPhone,shipping_method:"NA",postal_code:"NA",city:"Cairo",country:"EG",last_name:"NA",state:"NA"};
   const pk=await paymobPaymentKey(token,acc.priceEGP*100,String(po.id),integrationFor(paymentMethod),billing);
   const iframeId=process.env.PAYMOB_IFRAME_ID||"";const redirectUrl=`https://accept.paymob.com/api/acceptance/iframes/${iframeId}?payment_token=${pk}`;
   return NextResponse.json({orderNumber,redirectUrl});
  }catch(e){return NextResponse.json({orderNumber,warning:"تعذر بدء بوابة الدفع — ادفع يدوي وكلمنا واتساب برقم الطلب"})}
 }
 return NextResponse.json({orderNumber});
}
