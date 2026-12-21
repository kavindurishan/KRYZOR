import { NextRequest, NextResponse } from "next/server";
import { deleteProduct, updateProduct } from "@/lib/db";
import { isAdminAuthenticated } from "@/lib/auth";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const authed = await isAdminAuthenticated();
    if (!authed) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await context.params;
    const body = await request.json();

    const updated = await updateProduct(id, {
      name: body.name !== undefined ? String(body.name).trim().toUpperCase() : undefined,
      designCode: body.designCode !== undefined ? String(body.designCode).trim().toUpperCase() : undefined,
      chapterSlug: body.chapterSlug,
      chapterName: body.chapterName,
      category: body.category,
      productType: body.productType,
      shade: body.shade,
      price: body.price !== undefined ? Number(body.price) : undefined,
      compareAtPrice:
        body.compareAtPrice !== undefined
          ? body.compareAtPrice === null || body.compareAtPrice === ""
            ? null
            : Number(body.compareAtPrice)
          : undefined,
      costPrice:
        body.costPrice !== undefined
          ? body.costPrice === null || body.costPrice === ""
            ? null
            : Number(body.costPrice)
          : undefined,
      meaning: body.meaning,
      description: body.description,
      fabric: body.fabric,
      gsm: body.gsm,
      gsmConfirmed: body.gsmConfirmed,
      fit: body.fit,
      careInstructions: body.careInstructions,
      includesStoryCard: body.includesStoryCard,
      isLimitedEdition: body.isLimitedEdition,
      sku: body.sku,
      status: body.status,
      sizes: body.sizes,
      colors: body.colors,
      variants: body.variants,
      frontImage: body.frontImage,
      backImage: body.backImage,
      galleryImages: body.galleryImages,
      isNew: body.isNew,
      featured: body.featured,
      stock: body.stock !== undefined ? Math.max(0, Number(body.stock)) : undefined,
    });

    if (!updated) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({ product: updated });
  } catch (error) {
    console.error("PATCH /api/products/[id] error:", error);
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 });
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const authed = await isAdminAuthenticated();
    if (!authed) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await context.params;
    const deleted = await deleteProduct(id);
    if (!deleted) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/products/[id] error:", error);
    return NextResponse.json({ error: "Failed to delete product" }, { status: 500 });
  }
}
