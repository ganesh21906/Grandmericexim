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

    const member = await prisma.teamMember.update({
      where: { id },
      data: {
        ...(body.name !== undefined ? { name: String(body.name).trim() } : {}),
        ...(body.designation !== undefined
          ? { designation: String(body.designation).trim() }
          : {}),
        ...(body.bio !== undefined ? { bio: String(body.bio).trim() } : {}),
        ...(body.teamGroup !== undefined
          ? {
              teamGroup:
                body.teamGroup === "LEADERSHIP" ? "LEADERSHIP" : "OPERATIONAL",
            }
          : {}),
        ...(body.email !== undefined
          ? { email: body.email ? String(body.email).trim() : null }
          : {}),
        ...(body.phone !== undefined
          ? { phone: body.phone ? String(body.phone).trim() : null }
          : {}),
        ...(body.photoUrl !== undefined
          ? { photoUrl: body.photoUrl ? String(body.photoUrl).trim() : null }
          : {}),
        ...(typeof body.showPublicEmail === "boolean"
          ? { showPublicEmail: body.showPublicEmail }
          : {}),
        ...(typeof body.showPublicPhone === "boolean"
          ? { showPublicPhone: body.showPublicPhone }
          : {}),
        ...(body.sortOrder !== undefined
          ? { sortOrder: Number(body.sortOrder) || 0 }
          : {}),
        ...(typeof body.isPublished === "boolean"
          ? { isPublished: body.isPublished }
          : {}),
      },
    });
    return NextResponse.json({ member });
  } catch (error) {
    console.error("Admin team update error:", error);
    return NextResponse.json(
      { error: "Failed to update team member" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const { id } = await context.params;
    await prisma.teamMember.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to delete team member" },
      { status: 500 }
    );
  }
}
