import { NextRequest, NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";

const ALLOWED_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".pdf"]);
const MAX_FILE_SIZE = 6 * 1024 * 1024; // 6MB

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: "Please attach a payment slip file." }, { status: 400 });
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json({ error: "File size must be under 6MB." }, { status: 400 });
    }

    const ext = path.extname(file.name).toLowerCase() || ".jpg";
    if (!ALLOWED_EXTENSIONS.has(ext)) {
      return NextResponse.json(
        { error: "Only JPG, PNG, WEBP, or PDF receipts are allowed." },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // On serverless/cloud (e.g. Vercel), store as base64 data URL directly in MongoDB
    if (process.env.VERCEL === "1") {
      const mime = file.type || (ext === ".pdf" ? "application/pdf" : "image/jpeg");
      const dataUrl = `data:${mime};base64,${buffer.toString("base64")}`;
      return NextResponse.json({ url: dataUrl }, { status: 201 });
    }

    // Locally save to public/uploads/slips/
    const uploadDir = path.join(process.cwd(), "public", "uploads", "slips");
    await fs.mkdir(uploadDir, { recursive: true });

    const filename = `slip-${Date.now()}-${Math.random().toString(36).slice(2, 8)}${ext}`;
    const filepath = path.join(uploadDir, filename);
    await fs.writeFile(filepath, buffer);

    return NextResponse.json({ url: `/uploads/slips/${filename}` }, { status: 201 });
  } catch (error) {
    console.error("POST /api/upload-slip error:", error);
    return NextResponse.json({ error: "Failed to upload payment slip" }, { status: 500 });
  }
}
