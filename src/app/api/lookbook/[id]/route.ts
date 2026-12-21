import { NextRequest, NextResponse } from "next/server";
import { deleteLookbookItem } from "@/lib/db";
import { isAdminAuthenticated } from "@/lib/auth";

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
    const deleted = await deleteLookbookItem(id);
    if (!deleted) {
      return NextResponse.json({ error: "Lookbook item not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/lookbook/[id] error:", error);
    return NextResponse.json({ error: "Failed to delete lookbook item" }, { status: 500 });
  }
}
