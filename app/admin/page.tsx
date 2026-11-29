import { redirect } from "next/navigation";
import { hasAdminSession } from "@/lib/admin-session";
export default async function ReviewHome() { redirect(await hasAdminSession() ? "/admin/media" : "/admin/login"); }
