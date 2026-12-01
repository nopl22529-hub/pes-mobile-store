"use client";import {useState} from "react";import {useRouter} from "next/navigation";
export default function AccountForm({initial}:{initial?:any}){const r=useRouter();const [e,setE]=useState("");
 async function s(ev:any){ev.preventDefault();const f=new FormData(ev.target);
  const body={id:initial?.id,title:f.get("title"),description:f.get("description"),priceEGP:f.get("priceEGP"),coins:f.get("coins"),gp:f.get("gp"),teamStrength:f.get("teamStrength"),players:String(f.get("players")||"").split(",").map(x=>x.trim()).filter(Boolean),tags:String(f.get("tags")||"").split(",").map(x=>x.trim()).filter(Boolean),coverImage:f.get("coverImage"),gallery:String(f.get("gallery")||"").split(",").map(x=>x.trim()).filter(Boolean),status:f.get("status"),deliveryInfo:f.get("deliveryInfo")};
  const res=await fetch("/api/admin/accounts",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});if(!res.ok){setE("فشل الحفظ");return}r.push("/admin/accounts");}
 const v=(k:string,d="")=>initial?.[k]??d;const arr=(k:string)=>{try{return JSON.parse(initial?.[k]||"[]").join(", ")}catch{return ""}};
 return <form onSubmit={s} className="bg-white rounded-2xl shadow p-5 space-y-3 max-w-2xl">
 <input name="title" required defaultValue={v("title")} placeholder="عنوان الحساب" className="w-full border rounded-xl px-3 py-2.5"/>
 <textarea name="description" defaultValue={v("description")} placeholder="الوصف الكامل" className="w-full border rounded-xl px-3 py-2.5" rows={4}/>
 <div className="grid grid-cols-2 gap-3"><input name="priceEGP" type="number" required defaultValue={v("priceEGP")} placeholder="السعر ج.م" className="border rounded-xl px-3 py-2.5"/><input name="teamStrength" type="number" defaultValue={v("teamStrength")} placeholder="قوة الفريق" className="border rounded-xl px-3 py-2.5"/><input name="coins" type="number" defaultValue={v("coins")} placeholder="كوينز" className="border rounded-xl px-3 py-2.5"/><input name="gp" type="number" defaultValue={v("gp")} placeholder="GP" className="border rounded-xl px-3 py-2.5"/></div>
 <input name="players" defaultValue={arr("players")} placeholder="أهم اللاعبين — افصل بفاصلة" className="w-full border rounded-xl px-3 py-2.5"/>
 <input name="tags" defaultValue={arr("tags")} placeholder="وسوم — Epic, Legend" className="w-full border rounded-xl px-3 py-2.5"/>
 <input name="coverImage" defaultValue={v("coverImage")} placeholder="رابط صورة الغلاف" className="w-full border rounded-xl px-3 py-2.5"/>
 <input name="gallery" defaultValue={arr("gallery")} placeholder="روابط صور إضافية — افصل بفاصلة" className="w-full border rounded-xl px-3 py-2.5"/>
 <select name="status" defaultValue={v("status","available")} className="w-full border rounded-xl px-3 py-2.5"><option value="available">متاح</option><option value="reserved">محجوز</option><option value="sold">تم البيع</option></select>
 <textarea name="deliveryInfo" defaultValue={v("deliveryInfo")} placeholder="بيانات التسليم (للإدارة فقط — لا تظهر للزوار أبدًا)" className="w-full border rounded-xl px-3 py-2.5 bg-red-50" rows={3}/>
 {e&&<p className="text-red-600 font-bold">{e}</p>}<button className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold">حفظ</button></form>}
