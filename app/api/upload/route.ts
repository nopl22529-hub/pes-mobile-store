import {NextResponse} from "next/server";import {writeFile,mkdir} from "fs/promises";import path from "path";
export async function POST(req:Request){
 const fd=await req.formData();const f=fd.get("file") as File|null;if(!f) return NextResponse.json({error:"لا يوجد ملف"},{status:400});
 if(!f.type.startsWith("image/")) return NextResponse.json({error:"صور فقط"},{status:400});
 if(f.size>5*1024*1024) return NextResponse.json({error:"الصورة أكبر من 5MB"},{status:400});
 const buf=Buffer.from(await f.arrayBuffer());const ext=(f.name.split(".").pop()||"jpg").replace(/[^a-z0-9]/gi,"");const name=`receipt-${Date.now()}.${ext}`;
 const dir=path.join(process.cwd(),"public","uploads");await mkdir(dir,{recursive:true});await writeFile(path.join(dir,name),buf);
 return NextResponse.json({url:`/uploads/${name}`});
}
