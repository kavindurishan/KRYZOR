import { NextRequest, NextResponse } from "next/server";
import { findCustomerByEmail } from "@/lib/db";
import {
  CUSTOMER_COOKIE_NAME,
  createCustomerSessionToken,
  verifyPassword,
} from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();
    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
    }

    const customer = await findCustomerByEmail(String(email));
    if (!customer || !verifyPassword(String(password), customer.passwordHash)) {
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
    }

    const { passwordHash: _ph, ...publicCustomer } = customer;
    void _ph;

    const token = createCustomerSessionToken(customer.id, customer.email);
    const res = NextResponse.json({ customer: publicCustomer });
    res.cookies.set(CUSTOMER_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });
    return res;
  } catch (error) {
    console.error("POST /api/auth/login error:", error);
    return NextResponse.json({ error: "Login failed" }, { status: 500 });
  }
}
