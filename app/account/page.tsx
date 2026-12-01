export const dynamic="force-dynamic";
import {redirect} from "next/navigation";import Link from "next/link";import {prisma} from "@/lib/prisma";import {getCustomerSession} from "@/lib/customerAuth";import {fmtEGP,statusAr,reviewAr} from "@/lib/helpers";import ListingActions from "./ListingActions";import CustomerLogoutBtn from "@/components/CustomerLogoutBtn";
export default async function MyAccount(){
 const cs=await getCustomerSession().catch(()=>null);
 if(!cs) redirect("/login?next=/account");
 let customer:any=null,orders:any[]=[],listings:any[]=[],earnings:any[]=[];
 try{
  customer=await prisma.customer.findUnique({where:{id:cs.customerId}});
  orders=await prisma.order.findMany({where:{customerId:cs.customerId},orderBy:{createdAt:"desc"},include:{account:{select:{title:true}}}});
  listings=await prisma.account.findMany({where:{sellerId:cs.customerId},orderBy:{createdAt:"desc"}});
  earnings=await prisma.earning.findMany({where:{beneficiaryType:"seller",beneficiaryId:cs.customerId},orderBy:{createdAt:"desc"},include:{order:{select:{orderNumber:true}}}});
 }catch{}
 if(!customer) redirect("/login?next=/account");
 const pendingSum=earnings.filter((e:any)=>e.status==="pending").reduce((a:number,e:any)=>a+e.amountEGP,0);
 const paidSum=earnings.filter((e:any)=>e.status==="paid").reduce((a:number,e:any)=>a+e.amountEGP,0);
 return <div className="space-y-6">
 <div className="card-dark p-5 flex flex-wrap items-center gap-3 justify-between">
  <div><h1 className="text-2xl font-black text-white">أهلًا، {customer.name} ⚽</h1><p className="text-emerald-100/60 text-sm" dir="ltr">{customer.email}</p>{customer.phone&&<p className="text-emerald-100/60 text-sm">واتساب: {customer.phone}</p>}</div>
  <div className="flex gap-2"><Link href="/sell" className="bg-gold text-black px-4 py-2 rounded-xl font-extrabold">+ بيع حسابك</Link><CustomerLogoutBtn className="bg-red-500/15 border border-red-400/50 text-red-200 px-4 py-2 rounded-xl font-bold"/></div>
 </div>
 <div className="grid sm:grid-cols-2 gap-3">
  <div className="card-dark p-4"><p className="text-emerald-100/60 text-sm font-bold">رصيد البيع المستحق (لسه ما اتدفعش)</p><p className="text-3xl font-black text-gold mt-1">{fmtEGP(pendingSum)}</p></div>
  <div className="card-dark p-4"><p className="text-emerald-100/60 text-sm font-bold">إجمالي اللي استلمته</p><p className="text-3xl font-black text-pitchlight mt-1">{fmtEGP(paidSum)}</p></div>
 </div>
 <section><h2 className="text-xl font-black text-white mb-3">طلباتي ({orders.length})</h2>
 <div className="card-dark divide-y divide-white/10">{orders.map((o:any)=><div key={o.id} className="p-4 flex flex-wrap justify-between gap-2 items-center"><span className="text-emerald-50"><b dir="ltr" className="text-gold">{o.orderNumber}</b> — {o.account.title}</span><span className="text-emerald-50">{fmtEGP(o.amountEGP)}</span><span className="bg-white/10 px-2.5 py-1 rounded-full text-xs font-bold text-emerald-50">{statusAr(o.status)}</span><Link href={`/order/${o.orderNumber}`} className="text-gold underline text-sm font-bold">التفاصيل</Link></div>)}
 {orders.length===0&&<p className="p-4 text-emerald-100/60">لسه مفيش طلبات — <Link href="/#accounts" className="text-gold underline">تصفح الحسابات</Link></p>}</div></section>
 <section><h2 className="text-xl font-black text-white mb-3">حساباتي المعروضة للبيع ({listings.length})</h2>
 <div className="card-dark divide-y divide-white/10">{listings.map((a:any)=><div key={a.id} className="p-4 flex flex-wrap justify-between gap-2 items-center"><span className="text-emerald-50 font-bold">{a.title}</span><span className="text-gold font-bold">{fmtEGP(a.priceEGP)}</span><span className="bg-white/10 px-2.5 py-1 rounded-full text-xs font-bold text-emerald-50">{statusAr(a.status)} • {reviewAr(a.reviewStatus)}</span><ListingActions id={a.id} locked={a.status==="sold"||a.status==="reserved"}/></div>)}
 {listings.length===0&&<p className="p-4 text-emerald-100/60">لسه ما عرضتش حسابات — <Link href="/sell" className="text-gold underline">بيع حسابك دلوقتي</Link></p>}</div></section>
 <section><h2 className="text-xl font-black text-white mb-3">أرباح البيع ({earnings.length})</h2>
 <div className="card-dark divide-y divide-white/10">{earnings.map((e:any)=><div key={e.id} className="p-4 flex flex-wrap justify-between gap-2"><span className="text-emerald-50" dir="ltr">{e.order.orderNumber}</span><span className="text-gold font-bold">{fmtEGP(e.amountEGP)}</span><span className="text-emerald-50 text-sm">{e.status==="paid"?"✅ اتدفع":"⏳ مستحق"}</span></div>)}
 {earnings.length===0&&<p className="p-4 text-emerald-100/60">أرباحك هتظهر هنا بعد ما حساباتك تتباع وتتسلم.</p>}</div></section>
 </div>;
}
