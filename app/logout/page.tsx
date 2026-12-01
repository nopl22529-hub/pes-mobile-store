"use client";import {useEffect} from "react";
export default function Logout(){useEffect(()=>{(async()=>{await fetch("/api/customer/logout",{method:"POST"});location.href="/"})()},[]);return <p className="text-center py-10 text-emerald-50 font-bold">جاري تسجيل الخروج...</p>}
