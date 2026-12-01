# متجر حسابات بيس موبايل (PES / eFootball Mobile Store)

متجر عربي (RTL) لبيع حسابات eFootball **موبايل فقط** بالجنيه المصري. الدفع اليدوي (فوري / فودافون كاش / انستا باي + رفع إيصال + مراجعة إدارة + تسليم واتساب) هو المسار الأساسي من أول يوم. Paymob (فيزا/محفظة/كود فوري أوتوماتيك) موصّل بالكامل في الكود لكن **مقفول** ورا `PAYMOB_ENABLED=false` لحد ما تتفعّل مفاتيح حقيقية — الموقع يعرض "الدفع بالفيزا وفوري الأوتوماتيك قريبًا" ولا يوقف البيع اليدوي أبدًا.

## التشغيل محليًا
```bash
npm install
cp .env.example .env
# ولّد هاش كلمة سر الأدمن وحطه في ADMIN_PASSWORD_HASH داخل .env (متكتبش كلمة السر في الشات أبدًا):
node scripts/hash-password.js "كلمة-سر-قوية-من-اختيارك"
npx prisma db push
npm run db:seed   # 4 حسابات تجريبية موسومة [تجريبي] — احذفها من /admin/accounts
npm run dev       # http://localhost:3000
```
دخول الإدارة: `/admin/login` بالإيميل في `ADMIN_EMAIL` وكلمة السر اللي عملت لها الهاش.

## النشر على Vercel (مجاني، من غير كارت)
1. اعمل ريبو GitHub باسم **`pes-mobile-store`** وفعّله في Muse GitHub App، وارفع المشروع.
2. على Vercel: Import للريبو (Next.js بيُكتشف تلقائيًا — لا حاجة لـ vercel.json).
3. من Vercel Storage اعمل **Neon Postgres** واربطه بالمشروع (هيتظبط `DATABASE_URL` تلقائيًا).
4. انسخ `prisma/schema.postgres.prisma` فوق `prisma/schema.prisma` (تغيير provider لـ postgresql) قبل أول Deploy، أو شغّل `npx prisma db push` على قاعدة Neon.
5. حط متغيرات البيئة في Vercel Settings: `SESSION_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`, `PAYMOB_ENABLED=false`, `NEXT_PUBLIC_BASE_URL=https://your-domain`.
6. بعد النشر: ادخل `/admin/settings` وحط اسم المتجر ورقم الواتساب وأرقام الدفع اليدوي، احذف التجريبي، أضف حساباتك (بيانات التسليم في خانة الإدارة فقط — لا تظهر للزوار أبدًا).

ملحوظة رفع الإيصالات: محليًا بتتحفظ في `public/uploads`. على Vercel الملفات مؤقتة — للإنتاج اربط Vercel Blob أو اطلب الإيصال واتساب كبديل.

## تفعيل Paymob لاحقًا (تقديم فردي — الموافقة بيد المزوّد، مش مضمونة)
Paymob يتيح التعاقد أونلاين للأفراد بالبطاقة الشخصية + موقع فعّال حسب أسئلتهم الشائعة، وXPay يتيح للمستقلين بالبطاقة + حساب بنكي شخصي — في الحالتين التحقق من الهوية مطلوب والموافقة تقديرية، والتسجيل الضريبي قد يُطلب لاحقًا حسب حجم النشاط. جهّز قبل التقديم:
- [ ] موقع حي (رابط Vercel) بصفحات عربية وأسعار ج.م واضحة ورقم تواصل/واتساب ظاهر
- [ ] صفحات الخصوصية والشروط والاسترجاع/التسليم منشورة (موجودة في المشروع)
- [ ] بطاقة رقم قومي سارية + حساب بنكي للتسوية
- [ ] بعد القبول: من لوحة Paymob خد API Key + HMAC Secret + Integration IDs (كارت/محفظة/فوري) + Iframe ID وحطهم في متغيرات Vercel فقط (مش في الشات ولا في الكود)
- [ ] اضبط في Paymob: Transaction Processed Callback = `https://your-domain/api/paymob/webhook` و Transaction Response Callback = `https://your-domain/api/paymob/callback`
- [ ] جرّب بكروت اختبار Paymob في وضع Test، وبعد نجاحها غيّر `PAYMOB_ENABLED=true`

## الاختبار
```bash
npm run test:smoke   # فحص ملفات ومنطق أساسي
npm run build        # لازم ينجح قبل النشر
```

## الأدمنز والصلاحيات
- الأدوار: **OWNER مالك** (كل حاجة + إدارة الأدمنز والإعدادات وسجل النشاط) / **ADMIN أدمن** (حسابات + طلبات + تسليم) / **MODERATOR مشرف** (عرض + تأكيد إيصالات فقط، مبيشوفش بيانات التسليم).
- أول مالك بيتنشأ من `ADMIN_EMAIL` + `ADMIN_PASSWORD_HASH` في `.env` (عند أول دخول أو `npm run db:seed`). مفيش تسجيل ذاتي للأدمنز.
- المالك يضيف أدمنز من `/admin/admins`: الاسم + الإيميل + الدور + كلمة سر مؤقتة — الأدمن الجديد بيغيّرها إجباريًا أول دخول. المالك يقدر يغيّر الدور، يعطّل/يفعّل، يعيد تعيين كلمة السر، ويحذف — بس ميقدرش يحذف/ينزّل نفسه ولا آخر مالك.
- كل إجراء مهم بيتسجل في `/admin/audit` (للمالك فقط).

> ملحوظة: لو `prisma generate` فشل في تنزيل المحركات على شبكتك، جرّب `PRISMA_ENGINES_MIRROR=https://registry.npmmirror.com/-/binary/prisma npm run build`.
