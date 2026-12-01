"use client";
import {useState} from "react";
import {useRouter} from "next/navigation";

export default function SetupForm() {
  const r = useRouter();
  const [e, setE] = useState("");
  const [busy, setBusy] = useState(false);
  async function s(ev: any) {
    ev.preventDefault();
    setBusy(true);
    setE("");
    const f = new FormData(ev.target);
    const res = await fetch("/api/admin/setup", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({name: f.get("name"), email: f.get("email"), password: f.get("password"), confirmPassword: f.get("confirmPassword")}),
    });
    const j = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) { setE(j.error || "خطأ"); return; }
    r.push("/admin/login");
  }
  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl shadow p-6">
      <h1 className="text-2xl font-extrabold">إنشاء حساب المالك</h1>
      <p className="text-sm text-slate-600 mt-2">دي أول مرة — أنشئ حساب المالك بكلمة سر من اختيارك، وبعدها ادخل من صفحة الدخول. الصفحة دي هتتقفل تلقائيًا بعد إنشاء المالك.</p>
      <form onSubmit={s} className="space-y-3 mt-4">
        <input name="name" required placeholder="الاسم" className="w-full border rounded-xl px-3 py-2.5" />
        <input name="email" type="email" required placeholder="الإيميل" className="w-full border rounded-xl px-3 py-2.5" />
        <input name="password" type="password" required minLength={8} placeholder="كلمة السر (8 حروف على الأقل)" className="w-full border rounded-xl px-3 py-2.5" />
        <input name="confirmPassword" type="password" required minLength={8} placeholder="تأكيد كلمة السر" className="w-full border rounded-xl px-3 py-2.5" />
        {e && <p className="text-red-600 font-bold">{e}</p>}
        <button disabled={busy} className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold disabled:opacity-60">{busy ? "جاري الإنشاء..." : "إنشاء حساب المالك"}</button>
      </form>
    </div>
  );
}
