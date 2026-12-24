import { NextRequest, NextResponse } from "next/server";
import { getAllNewsletterSubscribers, subscribeNewsletter } from "@/lib/db";
import { isAdminAuthenticated } from "@/lib/auth";

export async function GET() {
  try {
    const authed = await isAdminAuthenticated();
    if (!authed) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const subscribers = await getAllNewsletterSubscribers();
    return NextResponse.json({ subscribers });
  } catch (error) {
    console.error("GET /api/newsletter error:", error);
    return NextResponse.json({ error: "Failed to load subscribers" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { email, consent, chapterInterest } = await request.json();
    if (!email || typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    if (!consent) {
      return NextResponse.json(
        { error: "Please confirm consent to receive NOVERTH updates." },
        { status: 400 }
      );
    }

    const subscriber = await subscribeNewsletter(email, true, chapterInterest);
    return NextResponse.json({ subscriber }, { status: 201 });
  } catch (error) {
    console.error("POST /api/newsletter error:", error);
    return NextResponse.json({ error: "Failed to subscribe" }, { status: 500 });
  }
}
