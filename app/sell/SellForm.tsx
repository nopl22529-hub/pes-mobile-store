"use client";import {useState} from "react";import {useRouter} from "next/navigation";
export default function SellForm({initial}:{initial?:any}){const r=useRouter();const [e,setE]=useState("");const [busy,setBusy]=useState(false);
 async function s(ev:any){ev.preventDefault();setBusy(true);setE("");const f=new FormData(ev.target);
  const body={id:initial?.id,title:f.get("title"),description:f.get("description"),priceEGP:f.get("priceEGP"),coins:f.get("coins"),gp:f.get("gp"),teamStrength:f.get("teamStrength"),players:String(f.get("players")||"").split(",").map(x=>x.trim()).filter(Boolean),tags:String(f.get("tags")||"").split(",").map(x=>x.trim()).filter(Boolean),coverImage:f.get("coverImage"),gallery:String(f.get("gallery")||"").split(",").map(x=>x.trim()).filter(Boolean),deliveryInfo:f.get("deliveryInfo"),sellerNote:f.get("sellerNote")};
  const res=await fetch("/api/customer/listings",{method:initial?.id?"PUT":"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
  const j=await res.json().catch(()=>({}));setBusy(false);if(!res.ok){setE(j.error||"فشل الحفظ");return}r.push("/account");r.refresh();}
 const v=(k:string,d="")=>initial?.[k]??d;const arr=(k:string)=>{try{return JSON.parse(initial?.[k]||"[]").join(", ")}catch{return ""}};
 return <form onSubmit={s} className="card-dark p-5 space-y-3 max-w-2xl mx-auto">
 <input name="title" required defaultValue={v("title")} placeholder="عنوان الحساب — مثال: فريق 3150 + Epic" className="input-dark"/>
 <textarea name="description" defaultValue={v("description")} placeholder="وصف كامل للحساب" className="input-dark" rows={4}/>
 <div className="grid grid-cols-2 gap-3"><input name="priceEGP" type="number" required defaultValue={v("priceEGP")} placeholder="السعر ج.م" className="input-dark"/><input name="teamStrength" type="number" defaultValue={v("teamStrength")} placeholder="قوة الفريق" className="input-dark"/><input name="coins" type="number" defaultValue={v("coins")} placeholder="كوينز" className="input-dark"/><input name="gp" type="number" defaultValue={v("gp")} placeholder="GP" className="input-dark"/></div>
 <input name="players" defaultValue={arr("players")} placeholder="أهم اللاعبين — افصل بفاصلة" className="input-dark"/>
 <input name="tags" defaultValue={arr("tags")} placeholder="وسوم — Epic, Legend" className="input-dark"/>
 <input name="coverImage" defaultValue={v("coverImage")} placeholder="رابط صورة الغلاف" className="input-dark"/>
 <input name="gallery" defaultValue={arr("gallery")} placeholder="روابط صور إضافية — افصل بفاصلة" className="input-dark"/>
 <textarea name="deliveryInfo" defaultValue={v("deliveryInfo")} placeholder="بيانات دخول اللعبة للتسليم (سرية — للإدارة فقط، مش هتظهر للزوار أبدًا)" className="input-dark" rows={3}/>
 <input name="sellerNote" defaultValue={v("sellerNote")} placeholder="ملاحظة للإدارة (اختياري)" className="input-dark"/>
 {e&&<p className="text-red-400 font-bold">{e}</p>}
 <button disabled={busy} className="w-full bg-gold text-black py-3 rounded-xl font-extrabold disabled:opacity-50">{busy?"جاري الإرسال...":initial?.id?"حفظ وإعادة الإرسال للمراجعة":"إرسال للمراجعة ⚽"}</button>
 <p className="text-xs text-emerald-100/50 text-center">الإدارة بتراجع الحساب قبل ما يظهر في المتجر. بعد البيع والتسليم، نصيبك بيظهر في «حسابي».</p></form>;
}
