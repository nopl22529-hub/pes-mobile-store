export const dynamic="force-dynamic";
import {prisma} from "@/lib/prisma";import {fmtEGP,parseJsonArr,statusAr,rarityOf,sellerLabel} from "@/lib/helpers";import Link from "next/link";import {notFound} from "next/navigation";import {CoinIcon} from "@/components/BallLogo";
export default async function Detail({params}:{params:{id:string}}){
 let a:any=null;try{a=await prisma.account.findUnique({where:{id:params.id},include:{seller:{select:{name:true}}}})}catch{}
 if(!a||a.reviewStatus!=="approved") notFound();
 const gallery=parseJsonArr(a.gallery);const players=parseJsonArr(a.players);const tags=parseJsonArr(a.tags);const rarity=rarityOf(a);
 const bar=(v:number,max:number)=>Math.min(100,Math.round(((v||0)/max)*100));
 return <div className="pb-24 md:pb-0"><div className="grid md:grid-cols-2 gap-6">
 <div><div className={`relative rounded-3xl overflow-hidden border-2 rarity-${rarity}`}><img src={a.coverImage||"https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=1200&q=80"} alt={a.title} className="w-full"/>
 <span className="absolute top-3 start-3 bg-black/70 border border-gold/60 text-gold text-xs px-2.5 py-1 rounded-full font-bold">{sellerLabel(a)}</span>
 {rarity!=="standard"&&<span className={`absolute top-3 end-3 text-xs px-2.5 py-1 rounded-full font-extrabold ${rarity==="epic"?"bg-purple-600 text-white":"bg-gold text-black"}`}>{rarity==="epic"?"EPIC":"LEGEND"}</span>}</div>
 <div className="grid grid-cols-3 gap-2 mt-2">{gallery.map((g:string,i:number)=><img key={i} src={g} alt="" className="rounded-xl h-24 w-full object-cover border border-white/10"/>)}</div></div>
 <div className="card-dark p-5"><span className="text-xs bg-pitch text-white px-2.5 py-1 rounded-full font-extrabold">موبايل فقط • {statusAr(a.status)}</span>
 <h1 className="text-2xl font-black mt-3 text-white">{a.title}</h1><p className="text-3xl font-black text-gold mt-2">{fmtEGP(a.priceEGP)}</p>
 <div className="space-y-3 mt-5 text-sm">
  <div><div className="flex justify-between font-bold text-emerald-50"><span>قوة الفريق</span><span className="text-gold">{a.teamStrength}</span></div><div className="statbar mt-1"><i style={{width:`${bar(a.teamStrength,3300)}%`}}/></div></div>
  <div><div className="flex justify-between font-bold text-emerald-50"><span><CoinIcon/> كوينز</span><span className="text-gold">{(a.coins||0).toLocaleString("ar-EG")}</span></div><div className="statbar mt-1"><i style={{width:`${bar(a.coins,5000)}%`}}/></div></div>
  <div><div className="flex justify-between font-bold text-emerald-50"><span>GP</span><span className="text-gold">{(a.gp||0).toLocaleString("ar-EG")}</span></div><div className="statbar mt-1"><i style={{width:`${bar(a.gp,1000000)}%`}}/></div></div>
 </div>
 {players.length>0&&<div className="mt-4"><b className="text-white">أهم اللاعبين:</b><div className="flex gap-1 flex-wrap mt-1.5">{players.map((p:string,i:number)=><span key={i} className="bg-gold/15 border border-gold/40 text-gold px-2 py-1 rounded-full text-xs font-bold">{p}</span>)}</div></div>}
 {tags.length>0&&<div className="flex gap-1 flex-wrap mt-2">{tags.map((t:string,i:number)=><span key={i} className="bg-white/10 text-emerald-50 px-2 py-1 rounded-full text-xs font-bold">{t}</span>)}</div>}
 <p className="mt-4 whitespace-pre-wrap text-emerald-100/80">{a.description}</p>
 <div className="bg-pitch/10 border border-pitch/40 rounded-xl p-3 mt-4 text-sm text-emerald-50">✅ <b>الضمان:</b> التسليم عبر واتساب بعد تأكيد الدفع. لو البيانات غلط أو الحساب مش شغال، بنصلّح أو نبدّل أو نرجّع الفلوس حسب <Link className="underline text-gold" href="/policies/refund">سياسة الاسترجاع</Link>. غيّر كلمة السر فور الاستلام.</div>
 <div className="hidden md:block">{a.status==="available"?<Link href={`/checkout?accountId=${a.id}`} className="block text-center bg-gradient-to-l from-pitch to-pitchlight text-white py-3.5 rounded-xl font-extrabold text-lg mt-4 shadow-glow">اشتري الآن ⚽</Link>:<p className="text-center bg-white/10 text-emerald-50 py-3 rounded-xl font-bold mt-4">غير متاح حاليًا ({statusAr(a.status)})</p>}</div>
 </div></div>
 <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#050b14]/95 backdrop-blur border-t border-pitch/40 px-4 py-3 flex items-center gap-3">
  <div className="shrink-0"><p className="text-[10px] text-emerald-100/60 font-bold">السعر</p><p className="text-xl font-black text-gold leading-none">{fmtEGP(a.priceEGP)}</p></div>
  {a.status==="available"?<Link href={`/checkout?accountId=${a.id}`} className="flex-1 text-center bg-gradient-to-l from-pitch to-pitchlight text-white py-3 rounded-xl font-extrabold">اشتري الآن ⚽</Link>:<span className="flex-1 text-center bg-white/10 py-3 rounded-xl font-bold">غير متاح ({statusAr(a.status)})</span>}
 </div></div>;
}
