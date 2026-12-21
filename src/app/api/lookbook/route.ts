import { NextRequest, NextResponse } from "next/server";
import { createLookbookItem, getAllLookbookItems } from "@/lib/db";
import { isAdminAuthenticated } from "@/lib/auth";

export async function GET() {
  try {
    const items = await getAllLookbookItems();
    return NextResponse.json({ items });
  } catch (error) {
    console.error("GET /api/lookbook error:", error);
    return NextResponse.json({ error: "Failed to load lookbook" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const authed = await isAdminAuthenticated();
    if (!authed) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const body = await request.json();
    if (!body.title || !body.imageUrl) {
      return NextResponse.json({ error: "Title and image URL are required" }, { status: 400 });
    }
    const item = await createLookbookItem({
      title: String(body.title).trim().toUpperCase(),
      caption: String(body.caption || "").trim(),
      chapterSlug: String(body.chapterSlug || "the-origin"),
      imageUrl: String(body.imageUrl).trim(),
      featured: Boolean(body.featured ?? true),
      order: Number(body.order ?? 10),
      isPlaceholder: Boolean(body.isPlaceholder ?? false),
    });
    return NextResponse.json({ item }, { status: 201 });
  } catch (error) {
    console.error("POST /api/lookbook error:", error);
    return NextResponse.json({ error: "Failed to create lookbook item" }, { status: 500 });
  }
}
