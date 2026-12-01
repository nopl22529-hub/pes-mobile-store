"use client";import Link from "next/link";
export default function ListingActions({id,locked}:{id:string;locked:boolean}){
 if(locked) return <span className="text-xs text-emerald-100/50">مقفول (محجوز/متباع)</span>;
 return <span className="flex gap-2"><Link href={`/sell?edit=${id}`} className="text-gold underline font-bold text-sm">تعديل</Link>
 <button className="text-red-400 underline font-bold text-sm" onClick={async()=>{if(!confirm("حذف الإعلان؟"))return;await fetch("/api/customer/listings",{method:"DELETE",headers:{"Content-Type":"application/json"},body:JSON.stringify({id})});location.reload()}}>حذف</button></span>;
}
