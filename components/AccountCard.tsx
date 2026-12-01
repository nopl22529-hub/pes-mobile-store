import Link from "next/link";import {fmtEGP,parseJsonArr,statusAr,rarityOf,sellerLabel} from "@/lib/helpers";import {CoinIcon} from "./BallLogo";
export default function AccountCard({a}:{a:any}){
 const tags=parseJsonArr(a.tags);const players=parseJsonArr(a.players);const rarity=rarityOf(a);
 const ribbon=a.status==="available"?"bg-pitch text-white":a.status==="sold"?"bg-red-600 text-white":"bg-amber-500 text-black";
 return <Link href={`/account/${a.id}`} className={`card-dark rarity-${rarity} overflow-hidden block border-2 hover:-translate-y-0.5 transition`}>
 <div className="relative"><img src={a.coverImage||"https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&q=80"} alt={a.title} className="w-full h-44 object-cover"/>
 <div className="absolute inset-0 bg-gradient-to-t from-[#050b14] via-transparent to-transparent"/>
 <span className={`absolute top-2 start-2 text-xs px-2.5 py-1 rounded-full font-extrabold ${ribbon}`}>{statusAr(a.status)}</span>
 {rarity!=="standard"&&<span className={`absolute top-2 end-2 text-[11px] px-2 py-1 rounded-full font-extrabold ${rarity==="epic"?"bg-purple-600 text-white":"bg-gold text-black"}`}>{rarity==="epic"?"EPIC":"LEGEND"}</span>}
 {a.isDemo&&<span className="absolute bottom-2 end-2 text-[11px] bg-black/70 text-white px-2 py-0.5 rounded-full">تجريبي</span>}
 <span className="absolute bottom-2 start-2 bg-black/70 border border-gold/60 text-gold text-xs px-2 py-1 rounded-full font-bold">{sellerLabel(a)}</span></div>
 <div className="p-4">
 <div className="flex items-start justify-between gap-2"><h3 className="font-extrabold line-clamp-2 min-h-[3rem] text-white">{a.title}</h3>
 <div className="text-center shrink-0"><p className="text-3xl font-black text-gold leading-none">{a.teamStrength||0}</p><p className="text-[10px] text-emerald-200/70 font-bold">قوة الفريق</p></div></div>
 <p className="text-2xl font-black text-pitchlight mt-1">{fmtEGP(a.priceEGP)}</p>
 <div className="grid grid-cols-2 gap-2 text-center text-xs mt-3">
  <div className="bg-white/5 border border-white/10 rounded-lg p-2 text-emerald-50"><CoinIcon/> <b>{(a.coins||0).toLocaleString("ar-EG")}</b><br/><span className="text-emerald-200/60">كوينز</span></div>
  <div className="bg-white/5 border border-white/10 rounded-lg p-2 text-emerald-50"><b>{(a.gp||0).toLocaleString("ar-EG")}</b><br/><span className="text-emerald-200/60">GP</span></div></div>
 <div className="flex flex-wrap gap-1 mt-2">{[...tags,...players].slice(0,4).map((t,i)=><span key={i} className="text-[11px] bg-gold/15 border border-gold/40 text-gold px-2 py-0.5 rounded-full font-bold">{t}</span>)}</div>
 <span className="mt-3 block text-center bg-gradient-to-l from-pitch to-pitchlight text-white py-2.5 rounded-xl font-extrabold">عرض التفاصيل والشراء</span></div></Link>;
}
