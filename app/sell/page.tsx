export const dynamic="force-dynamic";
import {redirect} from "next/navigation";import {prisma} from "@/lib/prisma";import {getCustomerSession} from "@/lib/customerAuth";import SellForm from "./SellForm";
export default async function Sell({searchParams}:{searchParams:any}){
 const cs=await getCustomerSession().catch(()=>null);
 if(!cs) redirect("/login?next=/sell");
 let initial:any=null;const editId=(searchParams.edit||"").toString();
 if(editId){try{const a=await prisma.account.findUnique({where:{id:editId}});if(a&&a.sellerId===cs.customerId)initial=a}catch{}}
 return <div><h1 className="text-3xl font-black text-white text-center">بيع حسابك ⚽</h1>
 <p className="text-emerald-100/60 text-center mt-1 mb-5">اعرض حسابك، الإدارة تراجعه، وبعد البيع والتسليم نصيبك يوصلك — تابع من «حسابي».</p>
 <SellForm initial={initial?JSON.parse(JSON.stringify(initial)):undefined}/></div>;
}
