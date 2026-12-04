import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const { id } = await context.params;
    const body = await request.json();

    const buyer = await prisma.buyerEnquiry.update({
      where: { id },
      data: {
        ...(body.status ? { status: body.status } : {}),
        ...(body.internalNotes !== undefined
          ? { internalNotes: body.internalNotes }
          : {}),
      },
    });
    return NextResponse.json({ buyer });
  } catch (error) {
    console.error("Buyer update error:", error);
    return NextResponse.json({ error: "Failed to update buyer enquiry" }, { status: 500 });
  }
}
