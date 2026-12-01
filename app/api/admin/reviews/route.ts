import {NextResponse} from "next/server";import {prisma} from "@/lib/prisma";import {getSession,hasRole} from "@/lib/auth";import {logAction} from "@/lib/audit";
export async function POST(req:Request){
 const s=await getSession();if(!hasRole(s,["OWNER","ADMIN"])) return NextResponse.json({error:"صلاحية غير كافية"},{status:403});
 const {accountId,action}=await req.json().catch(()=>({}));
 if(!accountId||!["approve","reject"].includes(action)) return NextResponse.json({error:"بيانات ناقصة"},{status:400});
 const acc=await prisma.account.findUnique({where:{id:accountId}}).catch(()=>null);
 if(!acc) return NextResponse.json({error:"الحساب غير موجود"},{status:404});
 const reviewStatus=action==="approve"?"approved":"rejected";
 await prisma.account.update({where:{id:accountId},data:{reviewStatus}});
 await logAction(s!.email,action==="approve"?"listing.approved":"listing.rejected",accountId,acc.title);
 return NextResponse.json({ok:true,reviewStatus});
}
