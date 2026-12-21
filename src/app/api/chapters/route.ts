import { NextResponse } from "next/server";
import { getAllChapters } from "@/lib/db";

export async function GET() {
  try {
    const chapters = await getAllChapters();
    return NextResponse.json({ chapters });
  } catch (error) {
    console.error("GET /api/chapters error:", error);
    return NextResponse.json({ error: "Failed to load chapters" }, { status: 500 });
  }
}
