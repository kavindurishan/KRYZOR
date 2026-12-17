import { getAllProducts } from "@/lib/db";
import { ShopClient } from "@/components/ShopClient";

export const dynamic = "force-dynamic";

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; shade?: string }>;
}) {
  const params = await searchParams;
  const products = await getAllProducts();

  return (
    <ShopClient
      initialProducts={products}
      initialCategory={params.category?.toUpperCase() || "ALL"}
      initialShade={params.shade?.toUpperCase() || "ALL"}
    />
  );
}
