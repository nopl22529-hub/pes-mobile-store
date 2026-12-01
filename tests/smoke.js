const fs=require("fs");const assert=require("assert");
["app/page.tsx","app/checkout/page.tsx","app/api/orders/route.ts","app/api/paymob/webhook/route.ts","app/policies/refund/page.tsx","app/admin/admins/page.tsx","app/admin/audit/page.tsx","app/api/admin/admins/route.ts","app/admin/setup/page.tsx","app/api/admin/setup/route.ts","prisma/schema.prisma",".env.example"].forEach(f=>assert(fs.existsSync(f),"missing "+f));
const schema=fs.readFileSync("prisma/schema.prisma","utf8");assert(schema.includes("AdminUser")&&schema.includes("AuditLog")&&schema.includes("deliveryInfo"),"schema models");
const adminsApi=fs.readFileSync("app/api/admin/admins/route.ts","utf8");assert(adminsApi.includes("OWNER")&&adminsApi.includes("bcrypt"),"admins api guards");
const paymob=fs.readFileSync("lib/paymob.ts","utf8");assert(paymob.includes("sha512")&&paymob.includes("PAYMOB_ENABLED"),"paymob");
console.log("SMOKE OK: store, checkout, paymob flag/HMAC, multi-admin + audit present");
