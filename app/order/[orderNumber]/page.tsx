export const dynamic="force-dynamic";
import {prisma} from "@/lib/prisma";import {getSettings} from "@/lib/settings";import {fmtEGP,statusAr,waLink} from "@/lib/helpers";import Link from "next/link";
export default async function OrderPage({params}:{params:{orderNumber:string}}){
 let o:any=null;try{o=await prisma.order.findUnique({where:{orderNumber:params.orderNumber},include:{account:true}})}catch{}
 const s=await getSettings();
 if(!o) return <div className="text-center py-10"><h1 className="text-2xl font-bold">الطلب غير موجود</h1><Link href="/" className="underline">عودة للمتجر</Link></div>;
 const wa=waLink(s.whatsappNumber,`مرحبًا، طلبي رقم ${o.orderNumber} — ${o.account.title} — ${fmtEGP(o.amountEGP)}. دفعت/عايز أكمل.`);
 return <div className="max-w-xl mx-auto bg-white rounded-2xl shadow p-6 text-center">
 <p className="text-5xl">✅</p><h1 className="text-2xl font-extrabold mt-2">تم استلام طلبك</h1>
 <p className="mt-2">رقم الطلب: <b dir="ltr">{o.orderNumber}</b></p>
 <p>الحالة: <b>{statusAr(o.status)}</b></p><p>المبلغ: <b>{fmtEGP(o.amountEGP)}</b></p><p className="text-slate-600">{o.account.title}</p>
 <p className="bg-slate-50 rounded-xl p-3 mt-4 text-sm">لو دفعت يدوي ورفعت الإيصال، هنراجع ونسلّمك بيانات الحساب على واتساب. لو لسه مدفعتش، حوّل وبعدين كلّمنا واتساب برقم الطلب.</p>
 <a href={wa} target="_blank" className="block bg-emerald-600 text-white py-3 rounded-xl font-bold mt-4">كلّمنا واتساب لإكمال التسليم</a>
 <Link href="/" className="block underline mt-3">عودة للمتجر</Link></div>;
}
