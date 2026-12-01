"use client";import {useState} from "react";import {useRouter} from "next/navigation";import Link from "next/link";import BallLogo from "@/components/BallLogo";
export default function Login(){const r=useRouter();const [e,setE]=useState("");const [busy,setBusy]=useState(false);
 async function s(ev:any){ev.preventDefault();setBusy(true);setE("");const f=new FormData(ev.target);
  const res=await fetch("/api/customer/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:f.get("email"),password:f.get("password")})});
  const j=await res.json().catch(()=>({}));setBusy(false);if(!res.ok){setE(j.error||"خطأ");return}
  const next=new URLSearchParams(location.search).get("next")||"/account";r.push(next.startsWith("/")?next:"/account");r.refresh();}
 return <div className="max-w-md mx-auto card-dark p-6">
 <div className="text-center"><BallLogo size={44}/><h1 className="text-2xl font-black text-white mt-2">تسجيل الدخول</h1><p className="text-sm text-emerald-100/60 mt-1">أهلًا بيك في الملعب — ادخل عشان تكمل شراء أو بيع.</p></div>
 <form onSubmit={s} className="space-y-3 mt-5">
 <input name="email" type="email" required placeholder="الإيميل" className="input-dark"/>
 <input name="password" type="password" required placeholder="كلمة السر" className="input-dark"/>
 {e&&<p className="text-red-400 font-bold">{e}</p>}
 <button disabled={busy} className="w-full bg-gradient-to-l from-pitch to-pitchlight text-white py-3 rounded-xl font-extrabold disabled:opacity-50">{busy?"جاري الدخول...":"دخول"}</button></form>
 <p className="text-sm text-emerald-100/60 mt-4 text-center">لسه معندكش حساب؟ <Link href="/register" className="text-gold font-bold underline">اعمل حساب جديد</Link></p></div>;
}
