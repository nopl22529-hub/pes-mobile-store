import {NextResponse} from "next/server";import {prisma} from "@/lib/prisma";import {getSession,hasRole} from "@/lib/auth";import {logAction} from "@/lib/audit";
export async function POST(req:Request){
 const s=await getSession();if(!hasRole(s,["OWNER"])) return NextResponse.json({error:"للمالك فقط"},{status:403});
 const {earningId,action}=await req.json().catch(()=>({}));
 if(!earningId||action!=="mark_paid") return NextResponse.json({error:"بيانات ناقصة"},{status:400});
 const e=await prisma.earning.findUnique({where:{id:earningId}}).catch(()=>null);
 if(!e) return NextResponse.json({error:"غير موجود"},{status:404});
 if(e.status==="paid") return NextResponse.json({ok:true,alreadyPaid:true});
 await prisma.earning.update({where:{id:earningId},data:{status:"paid",paidAt:new Date()}});
 await logAction(s!.email,"earning.paid",earningId,`${e.beneficiaryType}:${e.beneficiaryId}:${e.amountEGP}`);
 return NextResponse.json({ok:true});
}
