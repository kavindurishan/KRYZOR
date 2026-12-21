import { NextRequest, NextResponse } from "next/server";
import { getStoreSettings, updateStoreSettings } from "@/lib/db";
import { isAdminAuthenticated } from "@/lib/auth";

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
    const authed = await isAdminAuthenticated();
    if (!authed) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const settings = await updateStoreSettings({
      announcementEnabled: body.announcementEnabled,
      announcementText: body.announcementText,
      announcementLink: body.announcementLink,
      heroImage: body.heroImage,
      heroHeading: body.heroHeading,
      heroSubheading: body.heroSubheading,
      bankTransferEnabled: body.bankTransferEnabled,
      codEnabled: body.codEnabled,
      onlineGatewayEnabled: body.onlineGatewayEnabled,
      bankName: body.bankName,
      accountName: body.accountName,
      accountNumber: body.accountNumber,
      branchName: body.branchName,
      whatsappNumber: body.whatsappNumber,
      contactEmail: body.contactEmail,
      contactPhone: body.contactPhone,
      studioLocation: body.studioLocation,
      instagramUrl: body.instagramUrl,
      facebookUrl: body.facebookUrl,
      tiktokUrl: body.tiktokUrl,
      shippingFee: body.shippingFee !== undefined ? Number(body.shippingFee) : undefined,
      freeShippingOver:
        body.freeShippingOver !== undefined ? Number(body.freeShippingOver) : undefined,
      deliveryEstimate: body.deliveryEstimate,
      dropTitle: body.dropTitle,
      dropEndDate: body.dropEndDate,
    });
    return NextResponse.json({ settings });
  } catch (error) {
    console.error("PUT /api/settings error:", error);
    return NextResponse.json({ error: "Failed to update settings" }, { status: 500 });
  }
}
