import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json(
      { error: "Please sign in to save items." },
      { status: 401 }
    );
  }

  try {
    const { type, targetId } = await request.json();
    if (!targetId || (type !== "product" && type !== "listing")) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    if (type === "product") {
      const existing = await prisma.savedProduct.findUnique({
        where: { userId_productId: { userId: user.id, productId: targetId } },
      });
      if (existing) {
        await prisma.savedProduct.delete({ where: { id: existing.id } });
        return NextResponse.json({ saved: false });
      }
      await prisma.savedProduct.create({
        data: { userId: user.id, productId: targetId },
      });
      return NextResponse.json({ saved: true });
    }

    const existing = await prisma.savedListing.findUnique({
      where: { userId_listingId: { userId: user.id, listingId: targetId } },
    });
    if (existing) {
      await prisma.savedListing.delete({ where: { id: existing.id } });
      return NextResponse.json({ saved: false });
    }
    await prisma.savedListing.create({
      data: { userId: user.id, listingId: targetId },
    });
    return NextResponse.json({ saved: true });
  } catch (error) {
    console.error("Save toggle error:", error);
    return NextResponse.json({ error: "Action failed" }, { status: 500 });
  }
}
