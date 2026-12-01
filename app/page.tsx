export const dynamic="force-dynamic";
import {prisma} from "@/lib/prisma";import AccountCard from "@/components/AccountCard";import {DEMO_FALLBACK} from "@/lib/helpers";import Link from "next/link";
export default async function Home({searchParams}:{searchParams:any}){
 const q=(searchParams.q||"").toString();const maxPrice=Number(searchParams.maxPrice||0);const minCoins=Number(searchParams.minCoins||0);const minStrength=Number(searchParams.minStrength||0);const tag=(searchParams.tag||"").toString();const sort=(searchParams.sort||"newest").toString();
 let accounts:any[]=[];let availableCount=0;
 try{accounts=await prisma.account.findMany({where:{reviewStatus:"approved"},include:{seller:{select:{name:true}}},orderBy:sort==="price_asc"?{priceEGP:"asc"}:sort==="price_desc"?{priceEGP:"desc"}:sort==="strength"?{teamStrength:"desc"}:{createdAt:"desc"}});availableCount=accounts.filter((a:any)=>a.status==="available").length}catch{accounts=DEMO_FALLBACK as any;availableCount=1}
 if(accounts.length===0){accounts=DEMO_FALLBACK as any;availableCount=1}
 const filtered=accounts.filter((a:any)=>(!q||a.title.includes(q)||(a.description||"").includes(q))&&(!maxPrice||a.priceEGP<=maxPrice)&&(!minCoins||a.coins>=minCoins)&&(!minStrength||a.teamStrength>=minStrength)&&(!tag||(a.tags||"").includes(tag)||(a.players||"").includes(tag)));
 return <div>
 <section className="relative rounded-3xl overflow-hidden border border-pitch/40 pitch-lines">
  <img src="https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=1600&q=80" alt="" className="absolute inset-0 w-full h-full object-cover"/>
  <div className="absolute inset-0 bg-gradient-to-b from-[#050b14]/70 via-[#050b14]/80 to-[#050b14]"/>
  <div className="relative px-5 py-10 sm:py-14 text-center">
   <p className="text-gold font-extrabold tracking-wide text-sm">⚽ حسابات موبايل فقط • تسليم مضمون</p>
   <h1 className="text-3xl sm:text-5xl font-black text-white mt-2 leading-tight">حسابات eFootball Mobile<br/><span className="text-pitchlight">جاهزة تنزل الملعب</span></h1>
   <p className="text-emerald-100/85 mt-3 max-w-xl mx-auto">اشتري حساب جاهز بفريق قوي وكوينز، أو بيع حسابك وخد فلوسك بعد التسليم. ادفع يدوي (فوري / فودافون كاش / انستا باي) واستلم على واتساب.</p>
   <form method="get" className="mt-5 flex gap-2 max-w-lg mx-auto">
    <input name="q" defaultValue={q} placeholder="دوّر على حساب أو لاعب..." className="input-dark flex-1"/>
    <button className="bg-gold text-black px-5 rounded-xl font-extrabold shrink-0">بحث</button>
   </form>
   <div className="flex gap-2 justify-center mt-4 flex-wrap">
    <a href="#accounts" className="bg-pitch text-white px-5 py-2.5 rounded-xl font-extrabold shadow-glow">تصفح الحسابات</a>
    <Link href="/sell" className="bg-white/10 border border-gold text-gold px-5 py-2.5 rounded-xl font-extrabold">بيع حسابك</Link>
   </div>
   <div className="grid grid-cols-3 gap-2 max-w-lg mx-auto mt-6 text-center">
    <div className="bg-black/50 border border-white/10 rounded-xl p-3"><p className="text-2xl font-black text-gold">{availableCount}</p><p className="text-[11px] text-emerald-100/70 font-bold">حسابات متاحة الآن</p></div>
    <div className="bg-black/50 border border-white/10 rounded-xl p-3"><p className="text-lg font-black text-white pt-1">واتساب</p><p className="text-[11px] text-emerald-100/70 font-bold">تسليم بعد تأكيد الدفع</p></div>
    <div className="bg-black/50 border border-white/10 rounded-xl p-3"><p className="text-lg font-black text-white pt-1">يدوي آمن</p><p className="text-[11px] text-emerald-100/70 font-bold">مراجعة إيصال قبل التسليم</p></div>
   </div>
  </div>
 </section>
 <form id="accounts" className="card-dark p-4 mt-6 grid md:grid-cols-6 gap-3" method="get">
 <input name="q" defaultValue={q} placeholder="ابحث بالاسم..." className="input-dark md:col-span-2"/>
 <input name="maxPrice" type="number" defaultValue={maxPrice||""} placeholder="أقصى سعر" className="input-dark"/>
 <input name="minCoins" type="number" defaultValue={minCoins||""} placeholder="أقل كوينز" className="input-dark"/>
 <input name="minStrength" type="number" defaultValue={minStrength||""} placeholder="أقل قوة فريق" className="input-dark"/>
 <select name="sort" defaultValue={sort} className="input-dark"><option value="newest">الأحدث</option><option value="price_asc">السعر: الأقل</option><option value="price_desc">السعر: الأعلى</option><option value="strength">قوة الفريق</option></select>
 <input name="tag" defaultValue={tag} placeholder="لاعب / وسم (Epic...)" className="input-dark"/>
 <button className="bg-pitch text-white rounded-xl py-2.5 font-extrabold md:col-span-6">فلترة ⚽</button>
 </form>
 <p className="mt-4 text-sm text-emerald-100/60">{filtered.length} حساب</p>
 <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-2">{filtered.map((a:any)=><AccountCard key={a.id} a={a}/>)}</div>
 {filtered.length===0&&<p className="text-center py-10 text-emerald-100/60">لا توجد حسابات مطابقة — جرّب تخفيف الفلاتر.</p>}
 </div>;
}
