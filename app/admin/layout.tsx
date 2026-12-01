import {getSession} from "@/lib/auth";import Link from "next/link";import LogoutBtn from "./LogoutBtn";
export default async function AdminLayout({children}:{children:React.ReactNode}){
 const s=await getSession();
 if(!s) return <>{children}</>;
 const roleAr=({OWNER:"المالك",ADMIN:"أدمن",MODERATOR:"مشرف"} as Record<string,string>)[s.role]||s.role;
 return <div><div className="bg-white rounded-2xl shadow p-3 mb-4 flex flex-wrap gap-2 items-center text-sm">
 <span className="font-bold">{s.name||s.email} • {roleAr}</span><span className="flex-1"/>
 <Link href="/admin" className="px-3 py-1.5 bg-slate-100 rounded-lg font-bold">الرئيسية</Link>
 <Link href="/admin/accounts" className="px-3 py-1.5 bg-slate-100 rounded-lg font-bold">الحسابات</Link>
 {s.role!=="MODERATOR"&&<Link href="/admin/reviews" className="px-3 py-1.5 bg-amber-100 rounded-lg font-bold">طلبات البيع</Link>}
 <Link href="/admin/orders" className="px-3 py-1.5 bg-slate-100 rounded-lg font-bold">الطلبات</Link>
 {s.role!=="MODERATOR"&&<Link href="/admin/earnings" className="px-3 py-1.5 bg-emerald-100 rounded-lg font-bold">العمولات</Link>}
 {s.role==="OWNER"&&<Link href="/admin/settings" className="px-3 py-1.5 bg-slate-100 rounded-lg font-bold">الإعدادات</Link>}
 {s.role==="OWNER"&&<Link href="/admin/admins" className="px-3 py-1.5 bg-slate-900 text-white rounded-lg font-bold">الأدمنز</Link>}
 {s.role==="OWNER"&&<Link href="/admin/audit" className="px-3 py-1.5 bg-slate-100 rounded-lg font-bold">سجل النشاط</Link>}
 <Link href="/admin/change-password" className="px-3 py-1.5 bg-slate-100 rounded-lg font-bold">كلمة السر</Link>
 <LogoutBtn/></div>{children}</div>;
}
