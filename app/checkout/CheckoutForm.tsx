"use client";import {useState} from "react";import {useRouter} from "next/navigation";
export default function CheckoutForm({accountId,amountEGP,settings,paymobOn}:{accountId:string;amountEGP:number;settings:any;paymobOn:boolean}){
 const router=useRouter();const [method,setMethod]=useState("manual_fawry");const [busy,setBusy]=useState(false);const [err,setErr]=useState("");const [receipt,setReceipt]=useState("");
 async function onFile(e:any){const f=e.target.files?.[0];if(!f)return;const fd=new FormData();fd.append("file",f);const r=await fetch("/api/upload",{method:"POST",body:fd});const j=await r.json();if(j.url)setReceipt(j.url);else setErr("فشل رفع الإيصال");}
 async function submit(e:any){e.preventDefault();setBusy(true);setErr("");const fd=new FormData(e.target);
  const body={accountId,buyerName:fd.get("buyerName"),buyerPhone:fd.get("buyerPhone"),buyerEmail:fd.get("buyerEmail")||"",paymentMethod:method,receiptUrl:receipt,notes:fd.get("notes")||""};
  const r=await fetch("/api/orders",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});const j=await r.json();setBusy(false);
  if(!r.ok){setErr(j.error||"حدث خطأ");return}
  if(j.redirectUrl){window.location.href=j.redirectUrl;return}
  router.push(`/order/${j.orderNumber}`);}
 const numFor=(m:string)=>m==="manual_fawry"?settings.fawryNumber:m==="manual_vodafone"?settings.vodafoneCashNumber:m==="manual_instapay"?settings.instapayHandle:"";
 return <form onSubmit={submit} className="mt-4 space-y-3">
 <input name="buyerName" required placeholder="الاسم بالكامل" className="w-full border rounded-xl px-3 py-2.5"/>
 <input name="buyerPhone" required placeholder="رقم موبايل / واتساب (01xxxxxxxxx)" className="w-full border rounded-xl px-3 py-2.5"/>
 <input name="buyerEmail" type="email" placeholder="الإيميل (اختياري)" className="w-full border rounded-xl px-3 py-2.5"/>
 <div><p className="font-bold mb-2">طريقة الدفع — الإجمالي {amountEGP.toLocaleString("ar-EG")} ج.م</p>
 <div className="space-y-2">
 {[["manual_fawry","فوري — تحويل يدوي"],["manual_vodafone","فودافون كاش — تحويل يدوي"],["manual_instapay","انستا باي — تحويل يدوي"]].map(([v,l])=><label key={v} className="flex gap-2 border rounded-xl p-3 cursor-pointer"><input type="radio" name="pm" checked={method===v} onChange={()=>setMethod(v)}/><span>{l}</span></label>)}
 <label className="flex gap-2 border rounded-xl p-3 opacity-60"><input type="radio" disabled/><span>فيزا / ماستركارد / ميزة (Paymob) — الدفع بالفيزا وفوري الأوتوماتيك قريبًا{paymobOn?" (وضع تجريبي مفعّل)":""}</span></label>
 <label className="flex gap-2 border rounded-xl p-3 opacity-60"><input type="radio" disabled/><span>محفظة إلكترونية / كود فوري أوتوماتيك — قريبًا</span></label>
 </div></div>
 {method.startsWith("manual")&&<div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-sm">
 <p><b>حوّل {amountEGP.toLocaleString("ar-EG")} ج.م</b> إلى: <b dir="ltr">{numFor(method)||"— الرقم هيظهر بعد ما الإدارة تضيفه في الإعدادات —"}</b></p>
 <p className="mt-1">بعد التحويل ارفع صورة الإيصال تحت، وهنراجع ونسلّمك على واتساب. الحساب بيتحجز ليك 30 دقيقة لحد تأكيد الدفع.</p>
 <input type="file" accept="image/*" onChange={onFile} className="mt-2 w-full"/>{receipt&&<p className="text-emerald-700 font-bold mt-1">✅ تم رفع الإيصال</p>}
 </div>}
 <textarea name="notes" placeholder="ملاحظات (اختياري)" className="w-full border rounded-xl px-3 py-2.5"/>
 {err&&<p className="text-red-600 font-bold">{err}</p>}
 <button disabled={busy} className="w-full bg-emerald-600 text-white py-3 rounded-xl font-bold text-lg disabled:opacity-50">{busy?"جارٍ الإرسال...":"تأكيد الطلب"}</button>
 <p className="text-xs text-slate-500 text-center">بالضغط على تأكيد أنت توافق على الشروط وسياسة الاسترجاع. التسليم عبر واتساب بعد تأكيد الدفع.</p>
 </form>;
}
