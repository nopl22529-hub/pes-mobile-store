import Link from "next/link";
import BallLogo from "./BallLogo";
import CustomerLogoutBtn from "./CustomerLogoutBtn";
import {getCustomerSession} from "@/lib/customerAuth";
export default async function Header({storeName,whatsapp}:{storeName:string;whatsapp:string}){
 const wa=`https://wa.me/${(whatsapp||"").replace(/\D/g,"")}`;
 const cs=await getCustomerSession().catch(()=>null);
 return <header className="bg-[#050b14]/95 backdrop-blur border-b border-pitch/40 text-white sticky top-0 z-40"><div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3 flex-wrap">
 <Link href="/" className="font-extrabold text-lg flex items-center gap-2"><BallLogo/>{storeName}</Link>
 <nav className="flex items-center gap-2 sm:gap-3 text-sm flex-wrap">
  <Link href="/" className="hover:text-gold font-bold">الرئيسية</Link>
  <Link href="/#accounts" className="hover:text-gold font-bold">الحسابات</Link>
  <Link href="/sell" className="hover:text-gold font-bold">بيع حسابك</Link>
  {cs?<>
   <Link href="/account" className="hover:text-gold font-bold">طلباتي</Link>
   <Link href="/account" className="bg-pitch/20 border border-pitch px-3 py-1.5 rounded-lg font-bold">{cs.name}</Link>
   <CustomerLogoutBtn className="bg-red-500/15 border border-red-400/50 text-red-200 px-3 py-1.5 rounded-lg font-bold"/>
  </>:<>
   <Link href="/login" className="border border-white/30 px-3 py-1.5 rounded-lg font-bold">دخول</Link>
   <Link href="/register" className="bg-gold text-black px-3 py-1.5 rounded-lg font-extrabold">حساب جديد</Link>
  </>}
  <a href={wa} target="_blank" className="bg-pitch px-3 py-1.5 rounded-lg font-bold">واتساب</a>
 </nav>
 </div></header>;
}
