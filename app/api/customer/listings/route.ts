import {NextResponse} from "next/server";import {prisma} from "@/lib/prisma";import {getCustomerSession} from "@/lib/customerAuth";

function clean(b:any){
 const title=(b.title||"").trim();const priceEGP=Number(b.priceEGP);
 if(!title) return {error:"اكتب عنوان الحساب"};
 if(!priceEGP||priceEGP<=0) return {error:"اكتب سعر صحيح بالجنيه"};
 const arr=(v:any)=>Array.isArray(v)?v.map(String).map((x:string)=>x.trim()).filter(Boolean):String(v||"").split(",").map((x:string)=>x.trim()).filter(Boolean);
 return {data:{
  title,description:(b.description||"").trim(),priceEGP,
  coins:Number(b.coins||0),gp:Number(b.gp||0),teamStrength:Number(b.teamStrength||0),
  players:JSON.stringify(arr(b.players)),tags:JSON.stringify(arr(b.tags)),
  coverImage:(b.coverImage||"").trim(),gallery:JSON.stringify(arr(b.gallery)),
  deliveryInfo:(b.deliveryInfo||"").trim(),sellerNote:(b.sellerNote||"").trim(),
 }};
}

export async function POST(req:Request){
 const s=await getCustomerSession();if(!s) return NextResponse.json({error:"سجّل دخول الأول"},{status:401});
 const b=await req.json().catch(()=>({}));const c=clean(b);
 if((c as any).error) return NextResponse.json({error:(c as any).error},{status:400});
 const a=await prisma.account.create({data:{...(c as any).data,status:"available",reviewStatus:"pending",sellerId:s.customerId,isDemo:false}});
 return NextResponse.json({ok:true,id:a.id,reviewStatus:a.reviewStatus});
}

export async function PUT(req:Request){
 const s=await getCustomerSession();if(!s) return NextResponse.json({error:"سجّل دخول الأول"},{status:401});
 const b=await req.json().catch(()=>({}));if(!b.id) return NextResponse.json({error:"بيانات ناقصة"},{status:400});
 const ex=await prisma.account.findUnique({where:{id:b.id}}).catch(()=>null);
 if(!ex||ex.sellerId!==s.customerId) return NextResponse.json({error:"الحساب ده مش بتاعك"},{status:403});
 if(ex.status==="sold"||ex.status==="reserved") return NextResponse.json({error:"مينفعش تعدّل حساب محجوز أو متباع"},{status:409});
 const c=clean(b);if((c as any).error) return NextResponse.json({error:(c as any).error},{status:400});
 // Editing an approved listing sends it back to review.
 const a=await prisma.account.update({where:{id:b.id},data:{...(c as any).data,reviewStatus:"pending"}});
 return NextResponse.json({ok:true,id:a.id,reviewStatus:a.reviewStatus});
}

export async function DELETE(req:Request){
 const s=await getCustomerSession();if(!s) return NextResponse.json({error:"سجّل دخول الأول"},{status:401});
 const b=await req.json().catch(()=>({}));if(!b.id) return NextResponse.json({error:"بيانات ناقصة"},{status:400});
 const ex=await prisma.account.findUnique({where:{id:b.id}}).catch(()=>null);
 if(!ex||ex.sellerId!==s.customerId) return NextResponse.json({error:"الحساب ده مش بتاعك"},{status:403});
 if(ex.status==="sold"||ex.status==="reserved") return NextResponse.json({error:"مينفعش تحذف حساب محجوز أو متباع"},{status:409});
 await prisma.account.delete({where:{id:b.id}});
 return NextResponse.json({ok:true});
}
