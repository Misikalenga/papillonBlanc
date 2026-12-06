import { redirect } from "next/navigation";
import { getContent } from "@/lib/content";
import { isAdmin } from "@/lib/session";
import AdminEditor from "./AdminEditor";

export default async function AdminPage() {
  if (!(await isAdmin())) redirect("/admin/login");
  const content = await getContent();
  return <AdminEditor initial={content} />;
}
