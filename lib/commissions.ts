import {prisma} from "./prisma";
import {getSettings} from "./settings";

// Fixed-fee split per delivered sale (owner correction 2026-12-01):
// super admin gets superAdminFeeEGP (default 10), handling admin gets adminFeeEGP (default 20),
// seller gets the remainder (0 for store accounts). Computed once on delivery.
export async function applyDeliverySplit(orderId:string,handledBy:string){
 const order=await prisma.order.findUnique({where:{id:orderId},include:{account:true}});
 if(!order) return;
 const existing=await prisma.earning.count({where:{orderId}});
 if(existing>0) return; // already computed once
 const s=await getSettings();
 const amount=order.amountEGP;
 const superFee=Math.max(0,Number((s as any).superAdminFeeEGP??10));
 const adminFee=Math.max(0,Number((s as any).adminFeeEGP??20));
 const superAdminAmountEGP=Math.min(superFee,amount);
 const adminAmountEGP=Math.min(adminFee,Math.max(0,amount-superAdminAmountEGP));
 const remainder=Math.max(0,amount-superAdminAmountEGP-adminAmountEGP);
 const sellerId=order.account.sellerId;
 const sellerAmountEGP=sellerId?remainder:0;
 await prisma.order.update({where:{id:orderId},data:{handledBy:handledBy||order.handledBy,sellerAmountEGP,superAdminAmountEGP,adminAmountEGP}});
 const rows:{beneficiaryType:string;beneficiaryId:string;amountEGP:number}[]=[];
 if(superAdminAmountEGP>0){
  let ownerEmail="store-owner";
  try{const owner=await prisma.adminUser.findFirst({where:{role:"OWNER",isActive:true},orderBy:{createdAt:"asc"}});if(owner)ownerEmail=owner.email;}catch{}
  rows.push({beneficiaryType:"super_admin",beneficiaryId:ownerEmail,amountEGP:superAdminAmountEGP});
 }
 const adminBeneficiary=handledBy||order.handledBy;
 if(adminAmountEGP>0&&adminBeneficiary) rows.push({beneficiaryType:"admin",beneficiaryId:adminBeneficiary,amountEGP:adminAmountEGP});
 if(sellerId&&sellerAmountEGP>0) rows.push({beneficiaryType:"seller",beneficiaryId:sellerId,amountEGP:sellerAmountEGP});
 for(const r of rows){
  try{await prisma.earning.create({data:{orderId,...r}})}catch{}
 }
}
