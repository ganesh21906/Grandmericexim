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

    if (id === admin.id && body.status && body.status !== "ACTIVE") {
      return NextResponse.json(
        { error: "You cannot restrict your own admin account." },
        { status: 400 }
      );
    }

    const user = await prisma.user.update({
      where: { id },
      data: {
        ...(body.status ? { status: body.status } : {}),
        ...(body.membershipPlanId !== undefined
          ? { membershipPlanId: body.membershipPlanId || null }
          : {}),
      },
      select: {
        id: true,
        name: true,
        email: true,
        status: true,
        role: true,
        membershipPlan: { select: { id: true, name: true, code: true } },
      },
    });

    return NextResponse.json({ user });
  } catch {
    return NextResponse.json({ error: "Failed to update user" }, { status: 500 });
  }
}
