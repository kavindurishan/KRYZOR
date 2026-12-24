import type { Metadata } from "next";
import {
  getAllChapters,
  getAllLookbookItems,
  getPublicProducts,
  getStoreSettings,
} from "@/lib/db";
import { HomeClient } from "@/components/HomeClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "NOVERTH — Premium Streetwear & Lifestyle Clothing Sri Lanka",
  description:
    "Discover NOVERTH, a Sri Lankan lifestyle and streetwear brand inspired by ambition, individuality, and personal growth. Explore the Seven Chapters and wear your journey.",
};

export default async function HomePage() {
  const [products, chapters, lookbook, settings] = await Promise.all([
    getPublicProducts(),
    getAllChapters(),
    getAllLookbookItems(),
    getStoreSettings(),
  ]);

  return (
    <HomeClient
      products={products}
      chapters={chapters}
      lookbook={lookbook}
      settings={settings}
    />
  );
}
