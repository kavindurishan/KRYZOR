import { NextRequest, NextResponse } from "next/server";
import { createOrder, getAllOrders } from "@/lib/db";

export async function GET() {
  try {
    const orders = await getAllOrders();
    return NextResponse.json({ orders });
  } catch (error) {
    console.error("GET /api/orders error:", error);
    return NextResponse.json({ error: "Failed to load orders" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      customerName,
      customerEmail,
      customerPhone,
      deliveryAddress,
      city,
      notes,
      slipUrl,
      bankReference,
      items,
    } = body;

    if (
      !customerName ||
      !customerPhone ||
      !deliveryAddress ||
      !city ||
      !slipUrl ||
      !Array.isArray(items) ||
      items.length === 0
    ) {
      return NextResponse.json(
        { error: "All delivery fields, cart items, and payment slip upload are required." },
        { status: 400 }
      );
    }

    const order = await createOrder({
      customerName: String(customerName),
      customerEmail: String(customerEmail || ""),
      customerPhone: String(customerPhone),
      deliveryAddress: String(deliveryAddress),
      city: String(city),
      notes: String(notes || ""),
      slipUrl: String(slipUrl),
      bankReference: String(bankReference || ""),
      items,
    });

    return NextResponse.json({ order }, { status: 201 });
  } catch (error) {
    console.error("POST /api/orders error:", error);
    return NextResponse.json({ error: "Failed to place order" }, { status: 500 });
  }
}
