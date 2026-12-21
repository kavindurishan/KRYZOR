import { NextRequest, NextResponse } from "next/server";
import { getCustomerSession } from "@/lib/auth";
import { findCustomerById, getOrdersByCustomer, updateCustomerProfile } from "@/lib/db";

export async function GET() {
  try {
    const session = await getCustomerSession();
    if (!session) {
      return NextResponse.json({ customer: null, orders: [] });
    }
    const customer = await findCustomerById(session.customerId);
    if (!customer) {
      return NextResponse.json({ customer: null, orders: [] });
    }
    const orders = await getOrdersByCustomer(customer.id, customer.email);
    return NextResponse.json({ customer, orders });
  } catch (error) {
    console.error("GET /api/auth/me error:", error);
    return NextResponse.json({ error: "Failed to load account" }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const session = await getCustomerSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const body = await request.json();
    const updated = await updateCustomerProfile(session.customerId, {
      name: body.name !== undefined ? String(body.name).trim() : undefined,
      phone: body.phone !== undefined ? String(body.phone).trim() : undefined,
      district: body.district !== undefined ? String(body.district).trim() : undefined,
      city: body.city !== undefined ? String(body.city).trim() : undefined,
      address: body.address !== undefined ? String(body.address).trim() : undefined,
    });
    return NextResponse.json({ customer: updated });
  } catch (error) {
    console.error("PATCH /api/auth/me error:", error);
    return NextResponse.json({ error: "Failed to update profile" }, { status: 500 });
  }
}
