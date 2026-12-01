import Link from "next/link";
export default function Header({storeName,whatsapp}:{storeName:string;whatsapp:string}){
 const wa=`https://wa.me/${(whatsapp||"").replace(/\D/g,"")}`;
 return <header className="bg-slate-900 text-white sticky top-0 z-40"><div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
 <Link href="/" className="font-bold text-lg">⚽ {storeName}</Link>
 <nav className="flex items-center gap-3 text-sm"><Link href="/" className="hover:underline">المتجر</Link><Link href="/policies/refund" className="hover:underline">الضمان والاسترجاع</Link><a href={wa} target="_blank" className="bg-emerald-500 px-3 py-1.5 rounded-lg font-bold">واتساب</a></nav>
 </div></header>;
}
