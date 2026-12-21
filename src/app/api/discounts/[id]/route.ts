import { NextRequest, NextResponse } from "next/server";
import { deleteDiscountCode, updateDiscountCode } from "@/lib/db";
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
    const discount = await updateDiscountCode(id, {
      active: body.active,
      value: body.value !== undefined ? Number(body.value) : undefined,
      minOrderAmount:
        body.minOrderAmount !== undefined ? Number(body.minOrderAmount) : undefined,
      maxUses: body.maxUses !== undefined ? (body.maxUses ? Number(body.maxUses) : null) : undefined,
      expiresAt: body.expiresAt,
    });
    if (!discount) {
      return NextResponse.json({ error: "Discount code not found" }, { status: 404 });
    }
    return NextResponse.json({ discount });
  } catch (error) {
    console.error("PATCH /api/discounts/[id] error:", error);
    return NextResponse.json({ error: "Failed to update discount code" }, { status: 500 });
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
    const deleted = await deleteDiscountCode(id);
    if (!deleted) {
      return NextResponse.json({ error: "Discount code not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/discounts/[id] error:", error);
    return NextResponse.json({ error: "Failed to delete discount code" }, { status: 500 });
  }
}
