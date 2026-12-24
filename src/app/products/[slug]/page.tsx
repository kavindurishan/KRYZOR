import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getChapterBySlug,
  getProductBySlug,
  getPublicProducts,
  getStoreSettings,
} from "@/lib/db";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import type { PublicProduct } from "@/types";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = (await getProductBySlug(slug, false)) as PublicProduct | null;
  if (!product) return { title: "Product Not Found" };
  return {
    title: `${product.name} — ${product.chapterName || "NOVERTH"}`,
    description: product.meaning || product.description,
    openGraph: {
      title: `${product.name} | NOVERTH`,
      description: product.meaning || product.description,
      images: [product.frontImage],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = (await getProductBySlug(slug, false)) as PublicProduct | null;

  if (!product || product.status === "DRAFT" || product.status === "ARCHIVED") {
    notFound();
  }

  const [chapter, allProducts, settings] = await Promise.all([
    product.chapterSlug ? getChapterBySlug(product.chapterSlug) : Promise.resolve(null),
    getPublicProducts(),
    getStoreSettings(),
  ]);

  const relatedProducts = allProducts
    .filter((p) => p.id !== product.id && p.status === "AVAILABLE")
    .slice(0, 3);

  const isPurchasable =
    product.status === "AVAILABLE" && (!chapter || chapter.status === "AVAILABLE");

  // Structured data only for verified published products
  const jsonLd =
    isPurchasable && product.price > 0
      ? {
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.name,
          image: [product.frontImage, product.backImage].filter(Boolean),
          description: product.meaning || product.description,
          sku: product.sku || product.designCode || product.id,
          brand: {
            "@type": "Brand",
            name: "NOVERTH",
          },
          offers: {
            "@type": "Offer",
            priceCurrency: "LKR",
            price: product.price,
            availability:
              product.stock > 0
                ? "https://schema.org/InStock"
                : "https://schema.org/OutOfStock",
          },
        }
      : null;

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <ProductDetailClient
        product={product}
        chapter={chapter}
        relatedProducts={relatedProducts}
        settings={settings}
        isPurchasable={isPurchasable}
      />
    </>
  );
}
