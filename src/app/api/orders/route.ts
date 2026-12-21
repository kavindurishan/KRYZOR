import { NextRequest, NextResponse } from "next/server";
import { createOrder, getAllOrders } from "@/lib/db";
import { getCustomerSession, isAdminAuthenticated } from "@/lib/auth";

export async function GET() {
  try {
    const authed = await isAdminAuthenticated();
    if (!authed) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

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
      idempotencyKey,
      customerName,
      customerEmail,
      customerPhone,
      deliveryAddress,
      district,
      city,
      notes,
      paymentMethod,
      slipUrl,
      bankReference,
      discountCode,
      items,
    } = body;

    if (
      !customerName ||
      !customerPhone ||
      !deliveryAddress ||
      !city ||
      !Array.isArray(items) ||
      items.length === 0
    ) {
      return NextResponse.json(
        { error: "All delivery fields and cart items are required." },
        { status: 400 }
      );
    }

    const cleanedPhone = String(customerPhone).replace(/[\s-]/g, "");
    if (!/^(\+94|0)?[0-9]{9,10}$/.test(cleanedPhone)) {
      return NextResponse.json(
        { error: "Please enter a valid Sri Lankan phone number (e.g. 077 123 4567 or +94 77 123 4567)." },
        { status: 400 }
      );
    }

    const customerSession = await getCustomerSession();

    const order = await createOrder({
      idempotencyKey: idempotencyKey ? String(idempotencyKey) : undefined,
      customerId: customerSession?.customerId ?? null,
      customerName: String(customerName),
      customerEmail: String(customerEmail || customerSession?.email || ""),
      customerPhone: String(customerPhone),
      deliveryAddress: String(deliveryAddress),
      district: district ? String(district) : "",
      city: String(city),
      notes: String(notes || ""),
      paymentMethod: paymentMethod || "BANK_TRANSFER",
      slipUrl: slipUrl ? String(slipUrl) : "",
      bankReference: String(bankReference || ""),
      discountCode: discountCode ? String(discountCode) : undefined,
      items: items.map((item: Record<string, unknown>) => ({
        productId: String(item.productId),
        size: String(item.size || "M"),
        color: String(item.color || "Obsidian Black"),
        quantity: Number(item.quantity || 1),
      })),
    });

    return NextResponse.json({ order }, { status: 201 });
  } catch (error) {
    console.error("POST /api/orders error:", error);
    const message = error instanceof Error ? error.message : "Failed to place order";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
