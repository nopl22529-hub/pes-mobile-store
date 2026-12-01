import {NextResponse} from "next/server";
import bcrypt from "bcryptjs";
import {prisma} from "@/lib/prisma";
import {logAction} from "@/lib/audit";

// Same 4 demo accounts as prisma/seed.js (seeded only when accounts table is empty)
const DEMOS = [
  {title:"[تجريبي] حساب موبايل — فريق 3150 + Epic",priceEGP:850,coins:1200,gp:450000,teamStrength:3150,players:JSON.stringify(["Epic مهاجم","Legend وسط"]),tags:JSON.stringify(["Epic","Legend"]),coverImage:"https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&q=80",gallery:JSON.stringify(["https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&q=80"]),description:"حساب تجريبي للعرض فقط — احذفه من لوحة التحكم وأضف حساباتك الحقيقية. فريق قوي جاهز للعب.",isDemo:true,status:"available"},
  {title:"[تجريبي] حساب موبايل — كوينز كتير",priceEGP:500,coins:3000,gp:800000,teamStrength:2980,players:JSON.stringify(["Legend حارس"]),tags:JSON.stringify(["Legend","Coins"]),coverImage:"https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80",gallery:JSON.stringify(["https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80"]),description:"حساب تجريبي للعرض فقط.",isDemo:true,status:"available"},
  {title:"[تجريبي] حساب موبايل — بداية قوية",priceEGP:250,coins:500,gp:200000,teamStrength:2800,players:JSON.stringify([]),tags:JSON.stringify(["Starter"]),coverImage:"https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=800&q=80",gallery:JSON.stringify(["https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=800&q=80"]),description:"حساب تجريبي للعرض فقط.",isDemo:true,status:"available"},
  {title:"[تجريبي] حساب موبايل — تشكيلة كاملة",priceEGP:1200,coins:2000,gp:1000000,teamStrength:3250,players:JSON.stringify(["Epic مدافع","Epic مهاجم","Legend وسط"]),tags:JSON.stringify(["Epic","Legend","FullTeam"]),coverImage:"https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?w=800&q=80",gallery:JSON.stringify(["https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?w=800&q=80"]),description:"حساب تجريبي للعرض فقط.",isDemo:true,status:"available"},
];

export async function POST(req: Request) {
  const count = await prisma.adminUser.count();
  if (count > 0) {
    return NextResponse.json({error: "الإعداد الأولي اكتمل بالفعل"}, {status: 403});
  }
  const b = await req.json().catch(() => ({}));
  const name = (b.name || "").trim();
  const email = (b.email || "").toLowerCase().trim();
  const password = b.password || "";
  const confirmPassword = b.confirmPassword || "";
  if (!name) return NextResponse.json({error: "اكتب الاسم"}, {status: 400});
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({error: "اكتب إيميل صحيح"}, {status: 400});
  if (password.length < 8) return NextResponse.json({error: "كلمة السر لازم تكون 8 حروف على الأقل"}, {status: 400});
  if (password !== confirmPassword) return NextResponse.json({error: "كلمتا السر مش متطابقتين"}, {status: 400});

  const passwordHash = bcrypt.hashSync(password, 10);
  await prisma.adminUser.create({
    data: {name, email, passwordHash, role: "OWNER", mustChangePassword: false, createdBy: "first-run-setup"},
  });
  await prisma.settings.upsert({where: {id: 1}, update: {}, create: {id: 1}});
  const accountCount = await prisma.account.count();
  if (accountCount === 0) {
    for (const d of DEMOS) {
      await prisma.account.create({data: d});
    }
  }
  await logAction(email, "admin.first_run_setup", email, "First OWNER created via first-run setup");
  return NextResponse.json({ok: true});
}
