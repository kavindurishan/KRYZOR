import { NextRequest, NextResponse } from "next/server";
import { getStoreSettings, updateStoreSettings } from "@/lib/db";

export async function GET() {
  try {
    const settings = await getStoreSettings();
    return NextResponse.json({ settings });
  } catch (error) {
    console.error("GET /api/settings error:", error);
    return NextResponse.json({ error: "Failed to load settings" }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const settings = await updateStoreSettings({
      bankName: body.bankName,
      accountName: body.accountName,
      accountNumber: body.accountNumber,
      branchName: body.branchName,
      whatsappNumber: body.whatsappNumber,
      shippingFee: body.shippingFee !== undefined ? Number(body.shippingFee) : undefined,
      freeShippingOver: body.freeShippingOver !== undefined ? Number(body.freeShippingOver) : undefined,
      dropTitle: body.dropTitle,
      dropEndDate: body.dropEndDate,
    });
    return NextResponse.json({ settings });
  } catch (error) {
    console.error("PUT /api/settings error:", error);
    return NextResponse.json({ error: "Failed to update settings" }, { status: 500 });
  }
}
