import { NextRequest, NextResponse } from "next/server";
import { createProduct, getAllProducts } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category") ?? undefined;
    const shade = searchParams.get("shade") ?? undefined;
    const search = searchParams.get("search") ?? undefined;

    const products = await getAllProducts({ category, shade, search });
    return NextResponse.json({ products });
  } catch (error) {
    console.error("GET /api/products error:", error);
    return NextResponse.json({ error: "Failed to load products" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      name,
      category,
      shade,
      price,
      compareAtPrice,
      description,
      fabric,
      sizes,
      colors,
      frontImage,
      backImage,
      isNew,
      featured,
      stock,
    } = body;

    if (!name || !category || !shade || !price || !frontImage) {
      return NextResponse.json({ error: "Missing required product fields" }, { status: 400 });
    }

    const slug = `${String(name)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")}-${Date.now().toString().slice(-4)}`;

    const product = await createProduct({
      slug,
      name: String(name).toUpperCase(),
      category,
      shade,
      price: Number(price),
      compareAtPrice: compareAtPrice ? Number(compareAtPrice) : null,
      description: String(description || "Premium KRYZOR apparel."),
      fabric: String(fabric || "240 GSM Heavyweight Cotton"),
      sizes: Array.isArray(sizes) && sizes.length > 0 ? sizes : ["S", "M", "L", "XL"],
      colors: Array.isArray(colors) && colors.length > 0 ? colors : ["Black"],
      frontImage: String(frontImage),
      backImage: String(backImage || frontImage),
      isNew: Boolean(isNew ?? true),
      featured: Boolean(featured ?? false),
      stock: Number(stock ?? 20),
    });

    return NextResponse.json({ product }, { status: 201 });
  } catch (error) {
    console.error("POST /api/products error:", error);
    return NextResponse.json({ error: "Failed to create product" }, { status: 500 });
  }
}
