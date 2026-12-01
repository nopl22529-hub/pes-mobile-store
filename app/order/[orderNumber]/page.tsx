export const dynamic="force-dynamic";
import {prisma} from "@/lib/prisma";import {getSettings} from "@/lib/settings";import {fmtEGP,statusAr,waLink} from "@/lib/helpers";import Link from "next/link";
export default async function OrderPage({params}:{params:{orderNumber:string}}){
 let o:any=null;try{o=await prisma.order.findUnique({where:{orderNumber:params.orderNumber},include:{account:true}})}catch{}
 const s=await getSettings();
 if(!o) return <div className="text-center py-10"><h1 className="text-2xl font-bold text-white">الطلب غير موجود</h1><Link href="/" className="underline text-gold">عودة للمتجر</Link></div>;
 const wa=waLink(s.whatsappNumber,`مرحبًا، طلبي رقم ${o.orderNumber} — ${o.account.title} — ${fmtEGP(o.amountEGP)}. دفعت/عايز أكمل.`);
 return <div className="max-w-xl mx-auto card-dark p-6 text-center">
 <p className="text-5xl">🏆</p><h1 className="text-2xl font-black mt-2 text-white">تم استلام طلبك</h1>
 <p className="mt-2 text-emerald-50">رقم الطلب: <b dir="ltr" className="text-gold">{o.orderNumber}</b></p>
 <p className="text-emerald-50">الحالة: <b>{statusAr(o.status)}</b></p><p className="text-emerald-50">المبلغ: <b className="text-gold">{fmtEGP(o.amountEGP)}</b></p><p className="text-emerald-100/60">{o.account.title}</p>
 <p className="bg-white/5 border border-white/10 rounded-xl p-3 mt-4 text-sm text-emerald-50">لو دفعت يدوي ورفعت الإيصال، هنراجع ونسلّمك بيانات الحساب على واتساب. لو لسه مدفعتش، حوّل وبعدين كلّمنا واتساب برقم الطلب.</p>
 <a href={wa} target="_blank" className="block bg-pitch text-white py-3 rounded-xl font-extrabold mt-4 shadow-glow">كلّمنا واتساب لإكمال التسليم</a>
 <Link href="/" className="block underline mt-3 text-gold">عودة للمتجر</Link></div>;
}
