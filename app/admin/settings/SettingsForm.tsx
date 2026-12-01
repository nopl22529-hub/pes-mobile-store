"use client";import {useState} from "react";
export default function SettingsForm({initial}:{initial:any}){const [m,setM]=useState("");
 async function s(ev:any){ev.preventDefault();const f=new FormData(ev.target);const body=Object.fromEntries(f.entries());const r=await fetch("/api/admin/settings",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});const j=await r.json().catch(()=>({}));setM(r.ok?"✅ تم الحفظ":(j.error||"فشل الحفظ"));}
 return <form onSubmit={s} className="bg-white rounded-2xl shadow p-5 space-y-3 max-w-xl">
 <label className="block text-sm font-bold">اسم المتجر<input name="storeName" defaultValue={initial.storeName} className="w-full border rounded-xl px-3 py-2.5 mt-1"/></label>
 <label className="block text-sm font-bold">رقم واتساب التسليم<input name="whatsappNumber" defaultValue={initial.whatsappNumber} className="w-full border rounded-xl px-3 py-2.5 mt-1" placeholder="01xxxxxxxxx"/></label>
 <label className="block text-sm font-bold">رقم فوري (يدوي)<input name="fawryNumber" defaultValue={initial.fawryNumber} className="w-full border rounded-xl px-3 py-2.5 mt-1"/></label>
 <label className="block text-sm font-bold">رقم فودافون كاش<input name="vodafoneCashNumber" defaultValue={initial.vodafoneCashNumber} className="w-full border rounded-xl px-3 py-2.5 mt-1"/></label>
 <label className="block text-sm font-bold">حساب انستا باي<input name="instapayHandle" defaultValue={initial.instapayHandle} className="w-full border rounded-xl px-3 py-2.5 mt-1"/></label>
 <label className="block text-sm font-bold">شريط إعلان أعلى الموقع<input name="announcement" defaultValue={initial.announcement} className="w-full border rounded-xl px-3 py-2.5 mt-1"/></label>
 <div className="grid grid-cols-2 gap-3">
 <label className="block text-sm font-bold">عمولة السوبر أدمن (ج.م لكل بيعة)<input name="superAdminFeeEGP" type="number" min={0} defaultValue={initial.superAdminFeeEGP??10} className="w-full border rounded-xl px-3 py-2.5 mt-1"/></label>
 <label className="block text-sm font-bold">عمولة الأدمن (ج.م لكل بيعة)<input name="adminFeeEGP" type="number" min={0} defaultValue={initial.adminFeeEGP??20} className="w-full border rounded-xl px-3 py-2.5 mt-1"/></label>
 </div>
 <p className="text-xs text-slate-500">مبالغ ثابتة بتتخصم من سعر كل حساب عند التسليم، والباقي للبائع. مثال: حساب بـ 1000 ج.م وعمولات 10/20 = البائع ياخد 970.</p>
 {m&&<p className="font-bold">{m}</p>}<button className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold">حفظ الإعدادات</button></form>}
