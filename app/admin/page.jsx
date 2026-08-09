import { redirect } from "next/navigation";
import AdminDashboard from "@/app/components/admin/AdminDashboard";
import { isAdminLoggedIn } from "@/lib/admin-auth";
import { getAdminData } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Balika Admin",
  description: "Manage Balika storefront content and products.",
};

export default async function AdminPage() {
  if (!(await isAdminLoggedIn())) {
    redirect("/admin/login");
  }

  const data = await getAdminData();

  return <AdminDashboard {...data} />;
}
