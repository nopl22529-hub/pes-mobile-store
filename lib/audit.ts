import {prisma} from "./prisma";
export async function logAction(actorEmail:string,action:string,target="",details=""){try{await prisma.auditLog.create({data:{actorEmail,action,target,details}})}catch{}}
