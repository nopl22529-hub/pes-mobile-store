"use client";
export default function PayBtn({earningId}:{earningId:string}){
 return <button className="bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-sm font-bold" onClick={async()=>{if(!confirm("تأكيد صرف المستحق ده؟"))return;await fetch("/api/admin/earnings",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({earningId,action:"mark_paid"})});location.reload()}}>تم الصرف</button>;
}
