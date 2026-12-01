import Link from "next/link";import {fmtEGP,parseJsonArr,statusAr} from "@/lib/helpers";
export default function AccountCard({a}:{a:any}){
 const tags=parseJsonArr(a.tags);const players=parseJsonArr(a.players);
 return <Link href={`/account/${a.id}`} className="bg-white rounded-2xl shadow overflow-hidden border hover:shadow-lg transition block">
 <div className="relative"><img src={a.coverImage||"https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&q=80"} alt={a.title} className="w-full h-44 object-cover"/>
 <span className={`absolute top-2 start-2 text-xs px-2 py-1 rounded-full font-bold ${a.status==="available"?"bg-emerald-500 text-white":a.status==="sold"?"bg-red-500 text-white":"bg-amber-500 text-white"}`}>{statusAr(a.status)}</span>
 {a.isDemo&&<span className="absolute top-2 end-2 text-xs bg-black/70 text-white px-2 py-1 rounded-full">تجريبي</span>}</div>
 <div className="p-4"><h3 className="font-bold line-clamp-2 min-h-[3rem]">{a.title}</h3>
 <p className="text-2xl font-extrabold text-emerald-700 mt-1">{fmtEGP(a.priceEGP)}</p>
 <div className="grid grid-cols-3 gap-2 text-center text-xs mt-3"><div className="bg-slate-100 rounded-lg p-2"><b>{a.coins?.toLocaleString("ar-EG")}</b><br/>كوينز</div><div className="bg-slate-100 rounded-lg p-2"><b>{a.teamStrength}</b><br/>قوة الفريق</div><div className="bg-slate-100 rounded-lg p-2"><b>{a.gp?.toLocaleString("ar-EG")}</b><br/>GP</div></div>
 <div className="flex flex-wrap gap-1 mt-2">{[...tags,...players].slice(0,4).map((t,i)=><span key={i} className="text-[11px] bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded-full">{t}</span>)}</div>
 <span className="mt-3 block text-center bg-slate-900 text-white py-2 rounded-xl font-bold">عرض التفاصيل والشراء</span></div></Link>;
}
