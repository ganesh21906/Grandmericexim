import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const admin = await requireAdmin();
  if (!admin) {
    redirect("/login?next=/admin");
  }

  return <AdminDashboardClient adminName={admin.name} />;
}
