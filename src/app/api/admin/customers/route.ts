import { NextResponse } from "next/server";
import { getAllCustomers } from "@/lib/db";
import { isAdminAuthenticated } from "@/lib/auth";

export async function GET() {
  try {
    const authed = await isAdminAuthenticated();
    if (!authed) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const customers = await getAllCustomers();
    return NextResponse.json({ customers });
  } catch (error) {
    console.error("GET /api/admin/customers error:", error);
    return NextResponse.json({ error: "Failed to load customers" }, { status: 500 });
  }
}
