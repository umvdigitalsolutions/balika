import Storefront from "@/app/components/shop/Storefront";
import { getStorefrontData } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Shop Balika",
  description: "Shop Balika sarees, fabrics, apparels, and lifestyle products.",
};

export default async function ShopPage() {
  const data = await getStorefrontData();

  return <Storefront {...data} />;
}
