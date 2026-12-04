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

    const plan = await prisma.membershipPlan.update({
      where: { id },
      data: {
        ...(typeof body.isEnabled === "boolean" ? { isEnabled: body.isEnabled } : {}),
        ...(typeof body.name === "string" ? { name: body.name } : {}),
        ...(typeof body.description === "string" ? { description: body.description } : {}),
        ...(typeof body.priceLabel === "string" ? { priceLabel: body.priceLabel } : {}),
      },
    });
    return NextResponse.json({ plan });
  } catch {
    return NextResponse.json({ error: "Failed to update plan" }, { status: 500 });
  }
}
