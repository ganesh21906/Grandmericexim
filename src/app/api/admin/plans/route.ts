import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const plans = await prisma.membershipPlan.findMany({
    include: { _count: { select: { users: true } } },
    orderBy: { sortOrder: "asc" },
  });
  return NextResponse.json({ plans });
}
