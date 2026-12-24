import type { Metadata } from "next";
import { getAllChapters, getAllLookbookItems } from "@/lib/db";
import { LookbookClient } from "@/components/LookbookClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Lookbook — Editorial Archive",
  description:
    "Explore NOVERTH editorial photography and campaign visuals across the Seven Chapters.",
};

export default async function LookbookPage() {
  const [items, chapters] = await Promise.all([getAllLookbookItems(), getAllChapters()]);
  return <LookbookClient items={items} chapters={chapters} />;
}
