export const dynamic="force-dynamic";
import {prisma} from "@/lib/prisma";import {getSettings} from "@/lib/settings";import {fmtEGP,sellerLabel} from "@/lib/helpers";import {paymobEnabled} from "@/lib/paymob";import {getCustomerSession} from "@/lib/customerAuth";import CheckoutForm from "./CheckoutForm";import {notFound} from "next/navigation";import Link from "next/link";
export default async function Checkout({searchParams}:{searchParams:any}){
 const id=(searchParams.accountId||"").toString();let a:any=null;try{a=await prisma.account.findUnique({where:{id},include:{seller:{select:{name:true}}}})}catch{}
 if(!a||a.status!=="available"||a.reviewStatus!=="approved") notFound();
 const s=await getSettings();const gw=paymobEnabled();
 const cs=await getCustomerSession().catch(()=>null);
 let customer:any=null;
 if(cs){try{customer=await prisma.customer.findUnique({where:{id:cs.customerId},select:{name:true,email:true,phone:true}})}catch{}}
 return <div className="max-w-2xl mx-auto card-dark p-5">
 <h1 className="text-2xl font-black text-white">إتمام الشراء ⚽</h1>
 <div className="flex gap-3 mt-3 bg-white/5 border border-white/10 rounded-xl p-3"><img src={a.coverImage} className="w-20 h-20 object-cover rounded-xl" alt=""/><div><b className="text-white">{a.title}</b><p className="text-gold font-black text-xl">{fmtEGP(a.priceEGP)}</p><p className="text-xs text-emerald-100/60">موبايل فقط • كوينز {a.coins} • قوة {a.teamStrength} • {sellerLabel(a)}</p></div></div>
 {customer?<p className="mt-3 text-sm bg-pitch/10 border border-pitch/40 rounded-xl p-3 text-emerald-50">أهلًا {customer.name} — بياناتك متعبّية جاهزة، والطلب هيتربط بحسابك في «طلباتي».</p>:<p className="mt-3 text-sm bg-white/5 border border-white/10 rounded-xl p-3 text-emerald-100/80">تقدر تشتري كضيف، أو <Link href="/login" className="text-gold underline font-bold">سجّل دخول</Link> عشان الطلب يظهر في «طلباتي».</p>}
 <CheckoutForm accountId={a.id} amountEGP={a.priceEGP} settings={{fawryNumber:s.fawryNumber,vodafoneCashNumber:s.vodafoneCashNumber,instapayHandle:s.instapayHandle,whatsappNumber:s.whatsappNumber}} paymobOn={gw} prefill={customer?{buyerName:customer.name,buyerPhone:customer.phone||"",buyerEmail:customer.email}:null}/>
 </div>;
}
