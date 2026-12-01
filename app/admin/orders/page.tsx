export const dynamic="force-dynamic";import {prisma} from "@/lib/prisma";import {fmtEGP,statusAr,sellerLabel} from "@/lib/helpers";import OrderActions from "./OrderActions";import {getSession} from "@/lib/auth";
export default async function Page(){const s=await getSession();const canSeeDelivery=s?.role==="OWNER"||s?.role==="ADMIN";let rows:any[]=[];try{rows=await prisma.order.findMany({orderBy:{createdAt:"desc"},include:{account:{include:{seller:{select:{name:true}}}}}})}catch{}
 return <div><h1 className="text-2xl font-extrabold text-white">الطلبات</h1><div className="space-y-3 mt-4">
 {rows.map((o:any)=><div key={o.id} className="bg-white rounded-2xl shadow p-4"><div className="flex flex-wrap justify-between gap-2"><b dir="ltr">{o.orderNumber}</b><span className="bg-slate-100 px-2 py-1 rounded-full text-xs font-bold">{statusAr(o.status)}</span></div>
 <p className="mt-2">{o.account.title} — <b>{fmtEGP(o.amountEGP)}</b> • {sellerLabel(o.account)}</p><p className="text-sm text-slate-600">{o.buyerName} • {o.buyerPhone} • {o.paymentMethod}{o.customerId?" • عميل مسجل":" • ضيف"}</p>
 {o.handledBy&&<p className="text-xs text-slate-500">المسؤول: {o.handledBy}</p>}
 {o.status==="delivered"&&<p className="text-xs bg-emerald-50 border border-emerald-200 rounded-xl p-2 mt-2">التقسيم: بائع {fmtEGP(o.sellerAmountEGP)} • سوبر أدمن {fmtEGP(o.superAdminAmountEGP)} • أدمن {fmtEGP(o.adminAmountEGP)}</p>}
 {o.receiptUrl&&<a href={o.receiptUrl} target="_blank" className="underline text-indigo-700 text-sm">عرض إيصال الدفع</a>}
 {canSeeDelivery&&o.account.deliveryInfo&&<p className="bg-red-50 rounded-xl p-2 mt-2 text-sm whitespace-pre-wrap"><b>بيانات التسليم (إدارة فقط):</b> {o.account.deliveryInfo}</p>}
 <OrderActions orderId={o.id} status={o.status} role={s?.role||""}/></div>)}
 {rows.length===0&&<p className="text-slate-500">لا طلبات بعد.</p>}</div></div>}
