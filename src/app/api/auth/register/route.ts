import { NextRequest, NextResponse } from "next/server";
import { createCustomer } from "@/lib/db";
import {
  CUSTOMER_COOKIE_NAME,
  createCustomerSessionToken,
  hashPassword,
} from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const { name, email, phone, password, district, city, address } = await request.json();
    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "Name, email, and password are required." },
        { status: 400 }
      );
    }
    if (String(password).length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters." },
        { status: 400 }
      );
    }

    const customer = await createCustomer({
      name: String(name).trim(),
      email: String(email).trim().toLowerCase(),
      phone: String(phone || "").trim(),
      district: district ? String(district).trim() : "",
      city: city ? String(city).trim() : "",
      address: address ? String(address).trim() : "",
      passwordHash: hashPassword(String(password)),
    });

    const token = createCustomerSessionToken(customer.id, customer.email);
    const res = NextResponse.json({ customer }, { status: 201 });
    res.cookies.set(CUSTOMER_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });
    return res;
  } catch (error) {
    const message = error instanceof Error ? error.message : "Registration failed";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
