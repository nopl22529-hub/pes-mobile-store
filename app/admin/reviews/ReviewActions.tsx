"use client";
export default function ReviewActions({accountId}:{accountId:string}){
 async function act(a:string){await fetch("/api/admin/reviews",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({accountId,action:a})});location.reload()}
 return <span className="flex gap-2"><button onClick={()=>act("approve")} className="bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-sm font-bold">اعتماد ونشر</button><button onClick={()=>act("reject")} className="bg-red-600 text-white px-3 py-1.5 rounded-lg text-sm font-bold">رفض</button></span>;
}
