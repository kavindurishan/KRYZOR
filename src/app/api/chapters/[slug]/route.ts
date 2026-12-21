import { NextRequest, NextResponse } from "next/server";
import { getChapterBySlug, updateChapter } from "@/lib/db";
import { isAdminAuthenticated } from "@/lib/auth";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;
    const chapter = await getChapterBySlug(slug);
    if (!chapter) {
      return NextResponse.json({ error: "Chapter not found" }, { status: 404 });
    }
    return NextResponse.json({ chapter });
  } catch (error) {
    console.error("GET /api/chapters/[slug] error:", error);
    return NextResponse.json({ error: "Failed to load chapter" }, { status: 500 });
  }
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const authed = await isAdminAuthenticated();
    if (!authed) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { slug } = await context.params;
    const body = await request.json();

    const updated = await updateChapter(slug, {
      name: body.name,
      slogan: body.slogan,
      meaning: body.meaning,
      story: body.story,
      colorDirection: body.colorDirection,
      colorPalette: body.colorPalette,
      symbolConcept: body.symbolConcept,
      coverImage: body.coverImage,
      releaseDate: body.releaseDate,
      releaseLabel: body.releaseLabel,
      status: body.status,
      featured: body.featured,
      subDesigns: body.subDesigns,
      seoTitle: body.seoTitle,
      seoDescription: body.seoDescription,
    });

    if (!updated) {
      return NextResponse.json({ error: "Chapter not found" }, { status: 404 });
    }

    return NextResponse.json({ chapter: updated });
  } catch (error) {
    console.error("PATCH /api/chapters/[slug] error:", error);
    return NextResponse.json({ error: "Failed to update chapter" }, { status: 500 });
  }
}
