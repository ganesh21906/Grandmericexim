import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const team = await prisma.teamMember.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });
  return NextResponse.json({ team });
}

export async function POST(request: Request) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await request.json();
    if (!body.name || !body.designation || !body.bio) {
      return NextResponse.json(
        { error: "Name, designation, and biography are required." },
        { status: 400 }
      );
    }

    const member = await prisma.teamMember.create({
      data: {
        name: String(body.name).trim(),
        designation: String(body.designation).trim(),
        bio: String(body.bio).trim(),
        teamGroup: body.teamGroup === "LEADERSHIP" ? "LEADERSHIP" : "OPERATIONAL",
        email: body.email ? String(body.email).trim() : null,
        phone: body.phone ? String(body.phone).trim() : null,
        photoUrl: body.photoUrl ? String(body.photoUrl).trim() : null,
        showPublicEmail: Boolean(body.showPublicEmail),
        showPublicPhone: Boolean(body.showPublicPhone),
        sortOrder: Number(body.sortOrder) || 0,
        isPublished: body.isPublished !== false,
      },
    });
    return NextResponse.json({ member });
  } catch (error) {
    console.error("Admin team create error:", error);
    return NextResponse.json({ error: "Failed to add team member" }, { status: 500 });
  }
}
