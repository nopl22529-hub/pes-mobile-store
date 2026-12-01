export function parseJsonArr(s:string):string[]{try{const v=JSON.parse(s||"[]");return Array.isArray(v)?v.map(String):[]}catch{return[]}}
export function fmtEGP(n:number){return (n||0).toLocaleString("ar-EG")+" ج.م"}
export function statusAr(s:string){return ({available:"متاح",sold:"تم البيع",reserved:"محجوز",pending_payment:"بانتظار الدفع",payment_review:"مراجعة الدفع",paid:"تم الدفع",delivered:"تم التسليم",cancelled:"ملغي"} as Record<string,string>)[s]||s}
export function reviewAr(s:string){return ({approved:"معتمد",pending:"قيد المراجعة",rejected:"مرفوض"} as Record<string,string>)[s]||s}
export function earningAr(s:string){return ({seller:"بائع",super_admin:"سوبر أدمن (المالك)",admin:"أدمن"} as Record<string,string>)[s]||s}
export function genOrderNumber(){return "PES-"+Date.now().toString(36).toUpperCase()+"-"+Math.random().toString(36).slice(2,6).toUpperCase()}
export function waLink(phone:string,text:string){const d=(phone||"").replace(/\D/g,"");const intl=d.startsWith("20")?d:("20"+d.replace(/^0/,""));return `https://wa.me/${intl}?text=${encodeURIComponent(text)}`}
export function rarityOf(a:any):"epic"|"legend"|"standard"{const hay=((a?.tags||"")+" "+(a?.players||"")+" "+(a?.title||"")).toLowerCase();if(hay.includes("epic"))return "epic";if(hay.includes("legend"))return "legend";return "standard"}
export function sellerLabel(a:any){return a?.seller?.name?`بائع: ${a.seller.name}`:"من المتجر"}
export const DEMO_FALLBACK=[{id:"demo1",title:"[تجريبي] حساب موبايل — فريق 3150 + Epic",description:"حساب تجريبي للعرض.",priceEGP:850,coins:1200,gp:450000,teamStrength:3150,players:'["Epic مهاجم"]',tags:'["Epic"]',coverImage:"https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&q=80",gallery:"[]",status:"available",isDemo:true,reviewStatus:"approved",sellerId:null,seller:null,createdAt:new Date()}];
