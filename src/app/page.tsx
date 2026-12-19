import { getAllProducts, getStoreSettings } from "@/lib/db";
import { HomeClient } from "@/components/HomeClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [products, settings] = await Promise.all([
    getAllProducts(),
    getStoreSettings(),
  ]);

  return <HomeClient products={products} settings={settings} />;
}
