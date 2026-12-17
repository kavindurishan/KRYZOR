import { NextRequest, NextResponse } from "next/server";
import { getOrderById, updateOrderVerification } from "@/lib/db";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const order = await getOrderById(id.trim().toUpperCase());
    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }
    return NextResponse.json({ order });
  } catch (error) {
    console.error("GET /api/orders/[id] error:", error);
    return NextResponse.json({ error: "Failed to load order" }, { status: 500 });
  }
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const { action, orderStatus, adminNote } = body;

    if (!["VERIFY", "REJECT", "UPDATE_STATUS"].includes(action)) {
      return NextResponse.json({ error: "Invalid verification action" }, { status: 400 });
    }

    const updated = await updateOrderVerification(id, action, { orderStatus, adminNote });
    if (!updated) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    return NextResponse.json({ order: updated });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to update order";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
