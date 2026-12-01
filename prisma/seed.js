const {PrismaClient}=require("@prisma/client"); const p=new PrismaClient();
async function main(){
 await p.settings.upsert({where:{id:1},update:{},create:{id:1}});
 const demos=[
  {title:"[تجريبي] حساب موبايل — فريق 3150 + Epic",priceEGP:850,coins:1200,gp:450000,teamStrength:3150,players:JSON.stringify(["Epic مهاجم","Legend وسط"]),tags:JSON.stringify(["Epic","Legend"]),coverImage:"https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&q=80",gallery:JSON.stringify(["https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&q=80"]),description:"حساب تجريبي للعرض فقط — احذفه من لوحة التحكم وأضف حساباتك الحقيقية. فريق قوي جاهز للعب.",isDemo:true,status:"available"},
  {title:"[تجريبي] حساب موبايل — كوينز كتير",priceEGP:500,coins:3000,gp:800000,teamStrength:2980,players:JSON.stringify(["Legend حارس"]),tags:JSON.stringify(["Legend","Coins"]),coverImage:"https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80",gallery:JSON.stringify(["https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80"]),description:"حساب تجريبي للعرض فقط.",isDemo:true,status:"available"},
  {title:"[تجريبي] حساب موبايل — بداية قوية",priceEGP:250,coins:500,gp:200000,teamStrength:2800,players:JSON.stringify([]),tags:JSON.stringify(["Starter"]),coverImage:"https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=800&q=80",gallery:JSON.stringify(["https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=800&q=80"]),description:"حساب تجريبي للعرض فقط.",isDemo:true,status:"available"},
  {title:"[تجريبي] حساب موبايل — تشكيلة كاملة",priceEGP:1200,coins:2000,gp:1000000,teamStrength:3250,players:JSON.stringify(["Epic مدافع","Epic مهاجم","Legend وسط"]),tags:JSON.stringify(["Epic","Legend","FullTeam"]),coverImage:"https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?w=800&q=80",gallery:JSON.stringify(["https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?w=800&q=80"]),description:"حساب تجريبي للعرض فقط.",isDemo:true,status:"available"},
 ];
 for(const d of demos){ const ex=await p.account.findFirst({where:{title:d.title}}); if(!ex) await p.account.create({data:d}); }
 console.log("Seed done: settings + 4 demo accounts");
}
main().finally(()=>p.$disconnect());
// Owner seed: creates OWNER from ADMIN_EMAIL + ADMIN_PASSWORD_HASH if set and no admins exist
(async()=>{try{const {PrismaClient}=require("@prisma/client");const p2=new PrismaClient();const c=await p2.adminUser.count();const em=process.env.ADMIN_EMAIL;const h=process.env.ADMIN_PASSWORD_HASH;if(c===0&&em&&h){await p2.adminUser.create({data:{name:"المالك",email:em.toLowerCase(),passwordHash:h,role:"OWNER",mustChangePassword:false,createdBy:"env-seed"}});console.log("Owner seeded from env");}await p2.$disconnect();}catch(e){console.log("Owner seed skipped:",e.message)}})();
