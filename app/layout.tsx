import "./globals.css";import Header from "@/components/Header";import {getSettings} from "@/lib/settings";import Link from "next/link";import BallLogo from "@/components/BallLogo";
export const metadata={title:"متجر حسابات بيس موبايل",description:"بيع وشراء حسابات eFootball Mobile — تسليم عبر واتساب بعد تأكيد الدفع"};
export default async function RootLayout({children}:{children:React.ReactNode}){
 const s=await getSettings();
 const wa=`https://wa.me/${(s.whatsappNumber||"").replace(/\D/g,"")}`;
 return <html lang="ar" dir="rtl"><body className="pitch-bg min-h-screen"><Header storeName={s.storeName} whatsapp={s.whatsappNumber}/>
 {s.announcement&&<div className="bg-gold text-black text-center text-sm py-2 px-3 font-extrabold">{s.announcement}</div>}
 <main className="max-w-6xl mx-auto px-4 py-6 min-h-[60vh]">{children}</main>
 <footer className="bg-[#03070f] border-t border-pitch/30 text-emerald-100/80 mt-10"><div className="max-w-6xl mx-auto px-4 py-6 flex flex-wrap gap-4 text-sm justify-between items-center">
 <span className="flex items-center gap-2 font-bold"><BallLogo size={22}/>{s.storeName} — حسابات موبايل فقط</span>
 <span className="flex gap-3 flex-wrap"><Link href="/sell" className="hover:text-gold">بيع حسابك</Link><Link href="/policies/privacy" className="hover:text-gold">الخصوصية</Link><Link href="/policies/terms" className="hover:text-gold">الشروط</Link><Link href="/policies/refund" className="hover:text-gold">الاسترجاع والتسليم</Link><a href={wa} target="_blank" className="hover:text-gold">واتساب</a><Link href="/admin" className="hover:text-gold">الإدارة</Link></span></div></footer>
 </body></html>;
}
