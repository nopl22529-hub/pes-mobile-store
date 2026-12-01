import {SignJWT,jwtVerify} from "jose";
import {cookies} from "next/headers";
const secret=new TextEncoder().encode(process.env.SESSION_SECRET||"dev-secret-change-me");
export type CustomerSession={customerId:string;email:string;name:string};
export async function createCustomerSession(customerId:string,email:string,name:string){const t=await new SignJWT({customerId,email,name}).setProtectedHeader({alg:"HS256"}).setExpirationTime("7d").sign(secret);cookies().set("customer_session",t,{httpOnly:true,sameSite:"lax",path:"/",maxAge:60*60*24*7});}
export async function getCustomerSession():Promise<CustomerSession|null>{const t=cookies().get("customer_session")?.value;if(!t)return null;try{const {payload}=await jwtVerify(t,secret);return payload as unknown as CustomerSession}catch{return null}}
export function clearCustomerSession(){cookies().delete("customer_session")}
