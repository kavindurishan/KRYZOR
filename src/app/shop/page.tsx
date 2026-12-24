import type { Metadata } from "next";
import { getAllChapters, getPublicProducts } from "@/lib/db";
import { ShopClient } from "@/components/ShopClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Shop All Streetwear",
  description:
    "Browse NOVERTH Regular T-Shirts, Oversized T-Shirts, Hoodies, and Chapter releases in Sri Lanka.",
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{
    category?: string;
    type?: string;
    chapter?: string;
    shade?: string;
    filter?: string;
    search?: string;
  }>;
}) {
  const params = await searchParams;
  const [products, chapters] = await Promise.all([
    getPublicProducts(),
    getAllChapters(),
  ]);

  return (
    <ShopClient
      initialProducts={products}
      chapters={chapters}
      initialType={params.type?.toUpperCase() || "ALL"}
      initialChapter={params.chapter || "ALL"}
      initialFilter={params.filter || "ALL"}
      initialSearch={params.search || ""}
    />
  );
}
