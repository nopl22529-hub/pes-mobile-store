"use client";import {useState} from "react";
const roleAr:Record<string,string>={OWNER:"المالك",ADMIN:"أدمن",MODERATOR:"مشرف"};
export default function AdminsClient({initial,me}:{initial:any[];me:string}){
 const [rows,setRows]=useState(initial);const [msg,setMsg]=useState("");
 async function refresh(){const r=await fetch("/api/admin/admins");const j=await r.json();if(j.admins)setRows(j.admins)}
 async function add(ev:any){ev.preventDefault();const f=new FormData(ev.target);const body={name:f.get("name"),email:f.get("email"),role:f.get("role"),password:f.get("password")};
  const r=await fetch("/api/admin/admins",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});const j=await r.json();setMsg(r.ok?"✅ تمت إضافة الأدمن — ابعتله كلمة السر المؤقتة وهيغيّرها أول دخول":(j.error||"فشل"));if(r.ok){ev.target.reset();refresh()}}
 async function put(body:any){const r=await fetch("/api/admin/admins",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});const j=await r.json();setMsg(r.ok?"✅ تم الحفظ":(j.error||"فشل"));refresh()}
 async function del(id:string){if(!confirm("حذف الأدمن نهائيًا؟"))return;const r=await fetch("/api/admin/admins",{method:"DELETE",headers:{"Content-Type":"application/json"},body:JSON.stringify({id})});const j=await r.json();setMsg(r.ok?"✅ تم الحذف":(j.error||"فشل"));refresh()}
 return <div>
 <form onSubmit={add} className="bg-white rounded-2xl shadow p-4 mt-4 grid md:grid-cols-5 gap-2">
 <input name="name" required placeholder="الاسم" className="border rounded-xl px-3 py-2.5"/>
 <input name="email" type="email" required placeholder="الإيميل" className="border rounded-xl px-3 py-2.5"/>
 <select name="role" className="border rounded-xl px-3 py-2.5"><option value="ADMIN">أدمن (حسابات + طلبات + تسليم)</option><option value="MODERATOR">مشرف (عرض + تأكيد إيصالات)</option><option value="OWNER">مالك (كل حاجة)</option></select>
 <input name="password" required minLength={8} placeholder="كلمة سر مؤقتة (8+)" className="border rounded-xl px-3 py-2.5"/>
 <button className="bg-emerald-600 text-white rounded-xl font-bold py-2.5">+ إضافة أدمن</button></form>
 {msg&&<p className="font-bold mt-3">{msg}</p>}
 <div className="bg-white rounded-2xl shadow mt-4 overflow-x-auto"><table className="w-full text-sm"><thead><tr className="bg-slate-100"><th className="p-3 text-start">الأدمن</th><th className="p-3">الدور</th><th className="p-3">الحالة</th><th className="p-3">آخر دخول</th><th className="p-3">إجراءات</th></tr></thead><tbody>
 {rows.map((u:any)=><tr key={u.id} className="border-t"><td className="p-3"><b>{u.name}</b><br/><span dir="ltr">{u.email}</span><br/><span className="text-xs text-slate-500">أضافه: {u.createdBy}</span></td>
 <td className="p-3 text-center"><select defaultValue={u.role} disabled={u.email===me} onChange={e=>put({id:u.id,role:e.target.value})} className="border rounded-lg px-2 py-1"><option value="OWNER">مالك</option><option value="ADMIN">أدمن</option><option value="MODERATOR">مشرف</option></select></td>
 <td className="p-3 text-center">{u.isActive?"✅ مفعّل":"⛔ معطّل"}{u.mustChangePassword?" • لازم يغيّر كلمة السر":""}</td>
 <td className="p-3 text-center">{u.lastLoginAt?new Date(u.lastLoginAt).toLocaleString("ar-EG"):"—"}</td>
 <td className="p-3 text-center whitespace-nowrap"><button className="underline ms-2" onClick={()=>put({id:u.id,isActive:!u.isActive})}>{u.isActive?"تعطيل":"تفعيل"}</button><button className="underline ms-2" onClick={()=>{const p=prompt("كلمة سر مؤقتة جديدة (8+):");if(p)put({id:u.id,action:"reset_password",password:p})}}>إعادة تعيين</button><button className="text-red-600 underline ms-2" onClick={()=>del(u.id)}>حذف</button></td></tr>)}
 </tbody></table></div></div>}
