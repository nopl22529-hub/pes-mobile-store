"use client";import {useState} from "react";import {useRouter} from "next/navigation";import Link from "next/link";import BallLogo from "@/components/BallLogo";
export default function Register(){const r=useRouter();const [e,setE]=useState("");const [busy,setBusy]=useState(false);
 async function s(ev:any){ev.preventDefault();setBusy(true);setE("");const f=new FormData(ev.target);
  if(f.get("password")!==f.get("confirm")){setE("كلمتا السر مش متطابقتين");setBusy(false);return}
  const res=await fetch("/api/customer/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:f.get("name"),email:f.get("email"),phone:f.get("phone"),password:f.get("password")})});
  const j=await res.json().catch(()=>({}));setBusy(false);if(!res.ok){setE(j.error||"خطأ");return}r.push("/account");r.refresh();}
 return <div className="max-w-md mx-auto card-dark p-6">
 <div className="text-center"><BallLogo size={44}/><h1 className="text-2xl font-black text-white mt-2">حساب جديد ⚽</h1><p className="text-sm text-emerald-100/60 mt-1">سجّل عشان تشتري وتبيع حساباتك وتتابع طلباتك وأرباحك.</p></div>
 <form onSubmit={s} className="space-y-3 mt-5">
 <input name="name" required placeholder="الاسم" className="input-dark"/>
 <input name="email" type="email" required placeholder="الإيميل" className="input-dark"/>
 <input name="phone" placeholder="رقم واتساب (01xxxxxxxxx)" className="input-dark"/>
 <input name="password" type="password" required minLength={8} placeholder="كلمة السر (8 حروف على الأقل)" className="input-dark"/>
 <input name="confirm" type="password" required minLength={8} placeholder="تأكيد كلمة السر" className="input-dark"/>
 {e&&<p className="text-red-400 font-bold">{e}</p>}
 <button disabled={busy} className="w-full bg-gradient-to-l from-pitch to-pitchlight text-white py-3 rounded-xl font-extrabold disabled:opacity-50">{busy?"جاري الإنشاء...":"إنشاء الحساب"}</button></form>
 <p className="text-sm text-emerald-100/60 mt-4 text-center">عندك حساب؟ <Link href="/login" className="text-gold font-bold underline">سجّل دخول</Link></p></div>;
}
