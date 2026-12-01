export const dynamic="force-dynamic";
import {prisma} from "@/lib/prisma";import {getSettings} from "@/lib/settings";import {fmtEGP} from "@/lib/helpers";import {paymobEnabled} from "@/lib/paymob";import CheckoutForm from "./CheckoutForm";import {notFound} from "next/navigation";
export default async function Checkout({searchParams}:{searchParams:any}){
 const id=(searchParams.accountId||"").toString();let a:any=null;try{a=await prisma.account.findUnique({where:{id}})}catch{}
 if(!a||a.status!=="available") notFound();
 const s=await getSettings();const gw=paymobEnabled();
 return <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow p-5">
 <h1 className="text-2xl font-extrabold">إتمام الشراء</h1>
 <div className="flex gap-3 mt-3 bg-slate-50 rounded-xl p-3"><img src={a.coverImage} className="w-20 h-20 object-cover rounded-xl" alt=""/><div><b>{a.title}</b><p className="text-emerald-700 font-bold text-xl">{fmtEGP(a.priceEGP)}</p><p className="text-xs text-slate-500">موبايل فقط • كوينز {a.coins} • قوة {a.teamStrength}</p></div></div>
 <CheckoutForm accountId={a.id} amountEGP={a.priceEGP} settings={{fawryNumber:s.fawryNumber,vodafoneCashNumber:s.vodafoneCashNumber,instapayHandle:s.instapayHandle,whatsappNumber:s.whatsappNumber}} paymobOn={gw}/>
 </div>;
}
