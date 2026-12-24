import { NextRequest, NextResponse } from "next/server";
import { createProduct, getAllProducts, getPublicProducts } from "@/lib/db";
import { isAdminAuthenticated } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category") ?? undefined;
    const productType = searchParams.get("productType") ?? undefined;
    const shade = searchParams.get("shade") ?? undefined;
    const chapterSlug = searchParams.get("chapter") ?? undefined;
    const search = searchParams.get("search") ?? undefined;
    const isAdminQuery = searchParams.get("admin") === "1";

    if (isAdminQuery) {
      const authed = await isAdminAuthenticated();
      if (!authed) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
      const products = await getAllProducts({
        category,
        productType,
        shade,
        chapterSlug,
        search,
        includeUnpublished: true,
      });
      return NextResponse.json({ products });
    }

    const products = await getPublicProducts({
      category,
      productType,
      shade,
      chapterSlug,
      search,
    });
    return NextResponse.json({ products });
  } catch (error) {
    console.error("GET /api/products error:", error);
    return NextResponse.json({ error: "Failed to load products" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const authed = await isAdminAuthenticated();
    if (!authed) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const {
      name,
      slug: customSlug,
      designCode,
      chapterSlug,
      chapterName,
      category,
      productType,
      shade,
      price,
      compareAtPrice,
      costPrice,
      meaning,
      description,
      fabric,
      gsm,
      gsmConfirmed,
      fit,
      careInstructions,
      includesStoryCard,
      isLimitedEdition,
      sku,
      status,
      sizes,
      colors,
      variants,
      frontImage,
      backImage,
      galleryImages,
      isNew,
      featured,
      stock,
    } = body;

    if (!name || !category || !price || !frontImage) {
      return NextResponse.json({ error: "Missing required product fields" }, { status: 400 });
    }

    const parsedPrice = Number(price);
    if (!Number.isFinite(parsedPrice) || parsedPrice < 0) {
      return NextResponse.json({ error: "Invalid selling price" }, { status: 400 });
    }

    const baseSlug = String(customSlug || name)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const slug = customSlug ? baseSlug : `${baseSlug}-${Date.now().toString().slice(-4)}`;

    const product = await createProduct({
      slug,
      name: String(name).trim().toUpperCase(),
      designCode: designCode ? String(designCode).trim().toUpperCase() : undefined,
      chapterSlug: chapterSlug ? String(chapterSlug) : "the-origin",
      chapterName: chapterName ? String(chapterName) : "CHAPTER 01 — THE ORIGIN",
      category,
      productType: productType || undefined,
      shade: shade || "BLACK",
      price: parsedPrice,
      compareAtPrice: compareAtPrice ? Number(compareAtPrice) : null,
      costPrice: costPrice !== undefined && costPrice !== "" ? Number(costPrice) : null,
      meaning: meaning ? String(meaning).trim() : "",
      description: String(description || "Premium NOVERTH streetwear piece.").trim(),
      fabric: String(fabric || "Combed Cotton").trim(),
      gsm: gsm ? String(gsm).trim() : "",
      gsmConfirmed: Boolean(gsmConfirmed ?? false),
      fit: fit ? String(fit).trim() : "",
      careInstructions: Array.isArray(careInstructions) ? careInstructions : undefined,
      includesStoryCard: Boolean(includesStoryCard ?? false),
      isLimitedEdition: Boolean(isLimitedEdition ?? false),
      sku: sku ? String(sku).trim().toUpperCase() : undefined,
      status: status || "AVAILABLE",
      sizes: Array.isArray(sizes) && sizes.length > 0 ? sizes : ["S", "M", "L", "XL"],
      colors: Array.isArray(colors) && colors.length > 0 ? colors : ["Obsidian Black"],
      variants: Array.isArray(variants) ? variants : undefined,
      frontImage: String(frontImage).trim(),
      backImage: String(backImage || frontImage).trim(),
      galleryImages: Array.isArray(galleryImages) ? galleryImages : [],
      isNew: Boolean(isNew ?? true),
      featured: Boolean(featured ?? false),
      stock: Math.max(0, Number(stock ?? 0)),
    });

    return NextResponse.json({ product }, { status: 201 });
  } catch (error) {
    console.error("POST /api/products error:", error);
    return NextResponse.json({ error: "Failed to create product" }, { status: 500 });
  }
}
