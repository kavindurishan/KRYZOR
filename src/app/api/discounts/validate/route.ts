import { NextRequest, NextResponse } from "next/server";
import { validateDiscountCode } from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const { code, subtotal } = await request.json();
    const result = await validateDiscountCode(String(code || ""), Number(subtotal || 0));
    if (!result.valid) {
      return NextResponse.json({ error: result.message }, { status: 400 });
    }
    return NextResponse.json({
      valid: true,
      code: result.discount?.code,
      discountAmount: result.discountAmount,
      message: result.message,
    });
  } catch (error) {
    console.error("POST /api/discounts/validate error:", error);
    return NextResponse.json({ error: "Failed to validate discount code" }, { status: 500 });
  }
}
