export const dynamic="force-dynamic";
import {prisma} from "@/lib/prisma";import AccountCard from "@/components/AccountCard";import {DEMO_FALLBACK} from "@/lib/helpers";
export default async function Home({searchParams}:{searchParams:any}){
 const q=(searchParams.q||"").toString();const maxPrice=Number(searchParams.maxPrice||0);const minCoins=Number(searchParams.minCoins||0);const minStrength=Number(searchParams.minStrength||0);const tag=(searchParams.tag||"").toString();const sort=(searchParams.sort||"newest").toString();
 let accounts:any[]=[];
 try{accounts=await prisma.account.findMany({orderBy:sort==="price_asc"?{priceEGP:"asc"}:sort==="price_desc"?{priceEGP:"desc"}:sort==="strength"?{teamStrength:"desc"}:{createdAt:"desc"}})}catch{accounts=DEMO_FALLBACK as any}
 if(accounts.length===0) accounts=DEMO_FALLBACK as any;
 const filtered=accounts.filter((a:any)=>(!q||a.title.includes(q)||(a.description||"").includes(q))&&(!maxPrice||a.priceEGP<=maxPrice)&&(!minCoins||a.coins>=minCoins)&&(!minStrength||a.teamStrength>=minStrength)&&(!tag||(a.tags||"").includes(tag)||(a.players||"").includes(tag)));
 return <div>
 <h1 className="text-3xl font-extrabold">حسابات eFootball Mobile ⚽</h1>
 <p className="text-slate-600 mt-1">حسابات موبايل فقط — ادفع يدوي (فوري / فودافون كاش / انستا باي) واستلم على واتساب. الدفع بالفيزا وفوري الأوتوماتيك قريبًا.</p>
 <form className="bg-white rounded-2xl shadow p-4 mt-4 grid md:grid-cols-6 gap-3" method="get">
 <input name="q" defaultValue={q} placeholder="ابحث بالاسم..." className="border rounded-xl px-3 py-2 md:col-span-2"/>
 <input name="maxPrice" type="number" defaultValue={maxPrice||""} placeholder="أقصى سعر" className="border rounded-xl px-3 py-2"/>
 <input name="minCoins" type="number" defaultValue={minCoins||""} placeholder="أقل كوينز" className="border rounded-xl px-3 py-2"/>
 <input name="minStrength" type="number" defaultValue={minStrength||""} placeholder="أقل قوة فريق" className="border rounded-xl px-3 py-2"/>
 <select name="sort" defaultValue={sort} className="border rounded-xl px-3 py-2"><option value="newest">الأحدث</option><option value="price_asc">السعر: الأقل</option><option value="price_desc">السعر: الأعلى</option><option value="strength">قوة الفريق</option></select>
 <input name="tag" defaultValue={tag} placeholder="لاعب / وسم (Epic...)" className="border rounded-xl px-3 py-2"/>
 <button className="bg-slate-900 text-white rounded-xl py-2 font-bold">فلترة</button>
 </form>
 <p className="mt-4 text-sm text-slate-500">{filtered.length} حساب</p>
 <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-2">{filtered.map((a:any)=><AccountCard key={a.id} a={a}/>)}</div>
 {filtered.length===0&&<p className="text-center py-10 text-slate-500">لا توجد حسابات مطابقة — جرّب تخفيف الفلاتر.</p>}
 </div>;
}
