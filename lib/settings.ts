import {prisma} from "./prisma";
export async function getSettings(){try{const s=await prisma.settings.findUnique({where:{id:1}});if(s)return s;return await prisma.settings.create({data:{id:1}})}catch{return {id:1,storeName:"متجر حسابات بيس موبايل",whatsappNumber:"01000000000",fawryNumber:"",vodafoneCashNumber:"",instapayHandle:"",announcement:"تسليم فوري عبر واتساب بعد تأكيد الدفع"}}}
