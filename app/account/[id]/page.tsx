export const dynamic="force-dynamic";
import {prisma} from "@/lib/prisma";import {fmtEGP,parseJsonArr,statusAr} from "@/lib/helpers";import Link from "next/link";import {notFound} from "next/navigation";
export default async function Detail({params}:{params:{id:string}}){
 let a:any=null;try{a=await prisma.account.findUnique({where:{id:params.id}})}catch{}
 if(!a) notFound();
 const gallery=parseJsonArr(a.gallery);const players=parseJsonArr(a.players);const tags=parseJsonArr(a.tags);
 return <div className="grid md:grid-cols-2 gap-6">
 <div><img src={a.coverImage} alt={a.title} className="w-full rounded-2xl shadow"/><div className="grid grid-cols-3 gap-2 mt-2">{gallery.map((g:string,i:number)=><img key={i} src={g} alt="" className="rounded-xl h-24 w-full object-cover"/>)}</div></div>
 <div className="bg-white rounded-2xl shadow p-5"><span className="text-xs bg-slate-900 text-white px-2 py-1 rounded-full">موبايل فقط • {statusAr(a.status)}</span>
 <h1 className="text-2xl font-extrabold mt-3">{a.title}</h1><p className="text-3xl font-extrabold text-emerald-700 mt-2">{fmtEGP(a.priceEGP)}</p>
 <div className="grid grid-cols-3 gap-2 text-center mt-4"><div className="bg-slate-100 rounded-xl p-3"><b>{a.coins?.toLocaleString("ar-EG")}</b><br/><span className="text-xs">كوينز</span></div><div className="bg-slate-100 rounded-xl p-3"><b>{a.gp?.toLocaleString("ar-EG")}</b><br/><span className="text-xs">GP</span></div><div className="bg-slate-100 rounded-xl p-3"><b>{a.teamStrength}</b><br/><span className="text-xs">قوة الفريق</span></div></div>
 {players.length>0&&<p className="mt-4"><b>أهم اللاعبين:</b> {players.join("، ")}</p>}
 {tags.length>0&&<div className="flex gap-1 flex-wrap mt-2">{tags.map((t:string,i:number)=><span key={i} className="bg-indigo-100 px-2 py-1 rounded-full text-xs">{t}</span>)}</div>}
 <p className="mt-4 whitespace-pre-wrap text-slate-700">{a.description}</p>
 <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 mt-4 text-sm">✅ <b>الضمان:</b> التسليم عبر واتساب بعد تأكيد الدفع. لو البيانات غلط أو الحساب مش شغال، بنصلّح أو نبدّل أو نرجّع الفلوس حسب <Link className="underline" href="/policies/refund">سياسة الاسترجاع</Link>. غيّر كلمة السر فور الاستلام.</div>
 {a.status==="available"?<Link href={`/checkout?accountId=${a.id}`} className="block text-center bg-emerald-600 text-white py-3 rounded-xl font-bold text-lg mt-4">اشتري الآن</Link>:<p className="text-center bg-slate-200 py-3 rounded-xl font-bold mt-4">غير متاح حاليًا ({statusAr(a.status)})</p>}
 </div></div>;
}
