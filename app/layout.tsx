import "./globals.css";import Header from "@/components/Header";import {getSettings} from "@/lib/settings";import Link from "next/link";
export const metadata={title:"متجر حسابات بيس موبايل",description:"بيع حسابات eFootball Mobile — تسليم عبر واتساب بعد تأكيد الدفع"};
export default async function RootLayout({children}:{children:React.ReactNode}){
 const s=await getSettings();
 return <html lang="ar" dir="rtl"><body><Header storeName={s.storeName} whatsapp={s.whatsappNumber}/>
 {s.announcement&&<div className="bg-amber-100 text-amber-900 text-center text-sm py-2 px-3 font-bold">{s.announcement}</div>}
 <main className="max-w-6xl mx-auto px-4 py-6 min-h-[60vh]">{children}</main>
 <footer className="bg-slate-900 text-slate-300 mt-10"><div className="max-w-6xl mx-auto px-4 py-6 flex flex-wrap gap-4 text-sm justify-between"><span>{s.storeName} — حسابات موبايل فقط</span><span className="flex gap-3"><Link href="/policies/privacy" className="hover:underline">الخصوصية</Link><Link href="/policies/terms" className="hover:underline">الشروط</Link><Link href="/policies/refund" className="hover:underline">الاسترجاع والتسليم</Link><Link href="/admin" className="hover:underline">الإدارة</Link></span></div></footer>
 </body></html>;
}
