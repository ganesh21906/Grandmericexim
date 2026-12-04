import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { directoryListingSchema } from "@/lib/validators";
import { slugify } from "@/lib/utils";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const listings = await prisma.directoryListing.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ listings });
}

export async function POST(request: Request) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await request.json();
    const parsed = directoryListingSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid listing data" },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const baseSlug = slugify(d.slug || d.companyName);
    const exists = await prisma.directoryListing.findUnique({ where: { slug: baseSlug } });
    const slug = exists ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

    const listing = await prisma.directoryListing.create({
      data: {
        companyName: d.companyName,
        slug,
        category: d.category,
        productCategory: d.productCategory,
        products: d.products,
        country: d.country,
        location: d.location,
        description: d.description,
        website: d.website || null,
        contactEmail: d.contactEmail || null,
        contactPhone: d.contactPhone || null,
        isVerified: d.isVerified,
        isPublished: d.isPublished,
        isFeatured: d.isFeatured,
      },
    });
    return NextResponse.json({ listing });
  } catch (error) {
    console.error("Directory create error:", error);
    return NextResponse.json({ error: "Failed to create listing" }, { status: 500 });
  }
}
