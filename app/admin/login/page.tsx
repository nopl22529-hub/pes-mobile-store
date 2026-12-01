import Link from "next/link";
import {prisma} from "@/lib/prisma";
import LoginForm from "./LoginForm";

export const dynamic = "force-dynamic";

export default async function Login() {
  let needsSetup = false;
  try { needsSetup = (await prisma.adminUser.count()) === 0; } catch { needsSetup = false; }
  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl shadow p-6">
      <h1 className="text-2xl font-extrabold">دخول الإدارة</h1>
      {needsSetup && (
        <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-4">
          <p className="font-bold text-amber-900">أول مرة؟ أنشئ حساب المالك من هنا</p>
          <p className="text-sm text-amber-800 mt-1">لسه مفيش مالك للموقع — أنشئ حسابك الأول بكلمة سر من اختيارك.</p>
          <Link href="/admin/setup" className="inline-block mt-3 bg-slate-900 text-white px-4 py-2 rounded-xl font-bold">إنشاء حساب المالك</Link>
        </div>
      )}
      <LoginForm />
      <p className="text-xs text-slate-500 mt-3">مفيش تسجيل ذاتي للأدمنز — المالك بيضيفهم من الداشبورد.</p>
    </div>
  );
}
