export const dynamic="force-dynamic";import {prisma} from "@/lib/prisma";import {fmtEGP,earningAr} from "@/lib/helpers";import {getSession} from "@/lib/auth";import PayBtn from "./PayBtn";
export default async function Page(){const s=await getSession();
 if(!s||s.role==="MODERATOR") return <p className="bg-white rounded-2xl shadow p-6 font-bold">صفحة العمولات للمالك والأدمن فقط.</p>;
 let rows:any[]=[];
 try{
  const where=s.role==="OWNER"?{}:{beneficiaryType:"admin",beneficiaryId:s.email};
  rows=await prisma.earning.findMany({where,orderBy:{createdAt:"desc"},include:{order:{select:{orderNumber:true,amountEGP:true,account:{select:{title:true}}}}}});
 }catch{}
 const pendingSum=rows.filter((e:any)=>e.status==="pending").reduce((a:number,e:any)=>a+e.amountEGP,0);
 const paidSum=rows.filter((e:any)=>e.status==="paid").reduce((a:number,e:any)=>a+e.amountEGP,0);
 return <div><h1 className="text-2xl font-extrabold text-white">العمولات والمستحقات 💰</h1>
 <div className="grid grid-cols-2 gap-3 mt-4">
  <div className="bg-white rounded-2xl shadow p-4"><p className="text-slate-500 text-sm">إجمالي عمولات مستحقة (لسه ما اتصرفتش)</p><p className="text-2xl font-bold mt-1">{fmtEGP(pendingSum)}</p></div>
  <div className="bg-white rounded-2xl shadow p-4"><p className="text-slate-500 text-sm">إجمالي اللي اتصرف</p><p className="text-2xl font-bold mt-1">{fmtEGP(paidSum)}</p></div>
 </div>
 <div className="bg-white rounded-2xl shadow mt-4 overflow-x-auto"><table className="w-full text-sm"><thead><tr className="bg-slate-100"><th className="p-3 text-start">الطلب</th><th className="p-3">المستفيد</th><th className="p-3">المبلغ</th><th className="p-3">الحالة</th><th className="p-3">إجراء</th></tr></thead><tbody>
 {rows.map((e:any)=><tr key={e.id} className="border-t"><td className="p-3"><span dir="ltr">{e.order.orderNumber}</span><br/><span className="text-xs text-slate-500">{e.order.account.title}</span></td>
 <td className="p-3 text-center">{earningAr(e.beneficiaryType)}<br/><span className="text-xs" dir="ltr">{e.beneficiaryId}</span></td>
 <td className="p-3 text-center font-bold">{fmtEGP(e.amountEGP)}</td>
 <td className="p-3 text-center">{e.status==="paid"?"✅ اتصرف":"⏳ مستحق"}</td>
 <td className="p-3 text-center">{s.role==="OWNER"&&e.status==="pending"?<PayBtn earningId={e.id}/>:"—"}</td></tr>)}
 </tbody></table>{rows.length===0&&<p className="p-4 text-slate-500">لا عمولات بعد — بتتولد تلقائيًا عند تسليم أي طلب.</p>}</div>
 {s.role==="ADMIN"&&<p className="text-sm text-emerald-100/60 mt-3">انت شايف عمولاتك انت بس. الصرف بيتم عن طريق المالك.</p>}
 </div>}
