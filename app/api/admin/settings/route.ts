import {NextResponse} from "next/server";import {prisma} from "@/lib/prisma";import {getSession,hasRole} from "@/lib/auth";import {logAction} from "@/lib/audit";
export async function POST(req:Request){const s=await getSession();if(!hasRole(s,["OWNER"]))return NextResponse.json({error:"للمالك فقط"},{status:403});const b=await req.json();
 const superAdminFeeEGP=b.superAdminFeeEGP===undefined||b.superAdminFeeEGP===""?undefined:Number(b.superAdminFeeEGP);
 const adminFeeEGP=b.adminFeeEGP===undefined||b.adminFeeEGP===""?undefined:Number(b.adminFeeEGP);
 if(superAdminFeeEGP!==undefined&&(!Number.isFinite(superAdminFeeEGP)||superAdminFeeEGP<0))return NextResponse.json({error:"عمولة السوبر أدمن لازم تكون صفر أو أكتر"},{status:400});
 if(adminFeeEGP!==undefined&&(!Number.isFinite(adminFeeEGP)||adminFeeEGP<0))return NextResponse.json({error:"عمولة الأدمن لازم تكون صفر أو أكتر"},{status:400});
 const data:any={storeName:b.storeName,whatsappNumber:b.whatsappNumber,fawryNumber:b.fawryNumber,vodafoneCashNumber:b.vodafoneCashNumber,instapayHandle:b.instapayHandle,announcement:b.announcement};
 if(superAdminFeeEGP!==undefined)data.superAdminFeeEGP=Math.round(superAdminFeeEGP);
 if(adminFeeEGP!==undefined)data.adminFeeEGP=Math.round(adminFeeEGP);
 await prisma.settings.upsert({where:{id:1},update:data,create:{id:1,...data}});
 await logAction(s!.email,"settings.updated","settings",`${b.storeName} fees:${data.superAdminFeeEGP??"-"}/${data.adminFeeEGP??"-"}`);return NextResponse.json({ok:true});}
