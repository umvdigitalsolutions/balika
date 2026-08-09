import { redirect } from "next/navigation";
import AdminLogin from "@/app/components/admin/AdminLogin";
import { isAdminLoggedIn } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Balika Admin Login",
  description: "Sign in to manage Balika storefront content.",
};

export default async function AdminLoginPage() {
  if (await isAdminLoggedIn()) {
    redirect("/admin");
  }

  return <AdminLogin />;
}
