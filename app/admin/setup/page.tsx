import {redirect} from "next/navigation";
import {prisma} from "@/lib/prisma";
import SetupForm from "./SetupForm";

export const dynamic = "force-dynamic";

export default async function SetupPage() {
  let count = 1;
  try { count = await prisma.adminUser.count(); } catch { count = 1; }
  if (count > 0) redirect("/admin/login");
  return <SetupForm />;
}
