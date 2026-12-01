export const dynamic="force-dynamic";import {prisma} from "@/lib/prisma";import {fmtEGP,parseJsonArr} from "@/lib/helpers";import {getSession} from "@/lib/auth";import ReviewActions from "./ReviewActions";
export default async function Page(){const s=await getSession();
 if(s?.role==="MODERATOR"||!s) return <p className="bg-white rounded-2xl shadow p-6 font-bold">صفحة مراجعة طلبات البيع للمالك والأدمن فقط.</p>;
 let pending:any[]=[],decided:any[]=[];
 try{
  pending=await prisma.account.findMany({where:{reviewStatus:"pending"},orderBy:{createdAt:"asc"},include:{seller:{select:{name:true,email:true,phone:true}}}});
  decided=await prisma.account.findMany({where:{reviewStatus:{in:["approved","rejected"]},sellerId:{not:null}},orderBy:{updatedAt:"desc"},take:10,include:{seller:{select:{name:true}}}});
 }catch{}
 return <div><h1 className="text-2xl font-extrabold text-white">طلبات البيع للمراجعة ({pending.length})</h1>
 <div className="space-y-3 mt-4">
 {pending.map((a:any)=><div key={a.id} className="bg-white rounded-2xl shadow p-4">
  <div className="flex gap-3 flex-wrap"><img src={a.coverImage||"https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&q=80"} alt="" className="w-24 h-24 object-cover rounded-xl"/>
  <div className="flex-1 min-w-[220px]"><b>{a.title}</b><p className="text-emerald-700 font-bold text-lg">{fmtEGP(a.priceEGP)}</p>
  <p className="text-sm text-slate-600">البائع: {a.seller?.name||"—"} • {a.seller?.email||""} • {a.seller?.phone||""}</p>
  <p className="text-sm">كوينز {a.coins} • GP {a.gp} • قوة {a.teamStrength} • لاعبين: {parseJsonArr(a.players).join("، ")||"—"}</p>
  <p className="text-sm text-slate-600 whitespace-pre-wrap">{a.description}</p>
  {a.sellerNote&&<p className="text-xs bg-amber-50 rounded-lg p-2 mt-1">ملاحظة البائع: {a.sellerNote}</p>}
  <p className="bg-red-50 rounded-xl p-2 mt-2 text-sm whitespace-pre-wrap"><b>بيانات التسليم (إدارة فقط):</b> {a.deliveryInfo||"— لسه البائع ما كتبهاش —"}</p>
  </div></div><div className="mt-3"><ReviewActions accountId={a.id}/></div></div>)}
 {pending.length===0&&<p className="bg-white rounded-2xl shadow p-5 text-slate-500">مفيش طلبات بيع مستنية مراجعة دلوقتي. 🎉</p>}
 </div>
 {decided.length>0&&<><h2 className="font-bold text-lg mt-6 mb-2 text-white">أحدث قرارات</h2><div className="bg-white rounded-2xl shadow divide-y">{decided.map((a:any)=><div key={a.id} className="p-3 flex justify-between gap-2 text-sm"><span>{a.title} — {a.seller?.name||""}</span><b>{a.reviewStatus==="approved"?"✅ معتمد":"⛔ مرفوض"}</b></div>)}</div></>}
 </div>}
