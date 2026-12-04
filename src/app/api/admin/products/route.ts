import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { productSchema } from "@/lib/validators";
import { slugify } from "@/lib/utils";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const products = await prisma.product.findMany({
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ products });
}

export async function POST(request: Request) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await request.json();
    const parsed = productSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid product data" },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const baseSlug = slugify(d.slug || d.name);
    const existing = await prisma.product.findUnique({ where: { slug: baseSlug } });
    const slug = existing ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

    const product = await prisma.product.create({
      data: {
        name: d.name,
        slug,
        categoryId: d.categoryId,
        shortSummary: d.shortSummary,
        description: d.description,
        images: JSON.stringify(d.images),
        specifications: JSON.stringify(d.specifications),
        packagingInfo: d.packagingInfo,
        variations: JSON.stringify(d.variations),
        moq: d.moq || null,
        hsnCode: d.hsnCode || null,
        origin: d.origin,
        isFeatured: d.isFeatured,
        isPublished: d.isPublished,
        seoTitle: d.seoTitle || null,
        seoDescription: d.seoDescription || null,
      },
      include: { category: true },
    });

    return NextResponse.json({ product });
  } catch (error) {
    console.error("Admin product create error:", error);
    return NextResponse.json({ error: "Failed to create product" }, { status: 500 });
  }
}
