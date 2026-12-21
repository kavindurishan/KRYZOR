import { NextRequest, NextResponse } from "next/server";
import { createDiscountCode, getAllDiscountCodes } from "@/lib/db";
import { isAdminAuthenticated } from "@/lib/auth";

export async function GET() {
  try {
    const authed = await isAdminAuthenticated();
    if (!authed) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const discounts = await getAllDiscountCodes();
    return NextResponse.json({ discounts });
  } catch (error) {
    console.error("GET /api/discounts error:", error);
    return NextResponse.json({ error: "Failed to load discount codes" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const authed = await isAdminAuthenticated();
    if (!authed) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    if (!body.code || !body.type || body.value === undefined) {
      return NextResponse.json({ error: "Missing discount fields" }, { status: 400 });
    }

    const discount = await createDiscountCode({
      code: String(body.code),
      type: body.type === "PERCENTAGE" ? "PERCENTAGE" : "FIXED_LKR",
      value: Math.max(0, Number(body.value)),
      minOrderAmount: Math.max(0, Number(body.minOrderAmount || 0)),
      maxUses: body.maxUses ? Number(body.maxUses) : null,
      active: Boolean(body.active ?? true),
      expiresAt: body.expiresAt || null,
    });

    return NextResponse.json({ discount }, { status: 201 });
  } catch (error) {
    const msg = error instanceof Error ? error.message : "Failed to create discount";
    return NextResponse.json({ error: msg }, { status: 400 });
  }
}
