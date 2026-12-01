"use client";
export default function CustomerLogoutBtn({className=""}:{className?:string}){
 return <button className={className} onClick={async()=>{await fetch("/api/customer/logout",{method:"POST"});location.href="/"}}>خروج</button>;
}
