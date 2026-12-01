import {SignJWT,jwtVerify} from "jose";
import {cookies} from "next/headers";
const secret=new TextEncoder().encode(process.env.SESSION_SECRET||"dev-secret-change-me");
export type Session={email:string;role:string;name?:string};
export async function createSession(email:string,role:string,name=""){const t=await new SignJWT({email,role,name}).setProtectedHeader({alg:"HS256"}).setExpirationTime("7d").sign(secret);cookies().set("admin_session",t,{httpOnly:true,sameSite:"lax",path:"/",maxAge:60*60*24*7});}
export async function getSession():Promise<Session|null>{const t=cookies().get("admin_session")?.value;if(!t)return null;try{const {payload}=await jwtVerify(t,secret);return payload as unknown as Session}catch{return null}}
export function clearSession(){cookies().delete("admin_session")}
export function hasRole(s:Session|null,roles:string[]){return !!s&&roles.includes(s.role)}
