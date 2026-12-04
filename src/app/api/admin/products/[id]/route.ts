import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { productSchema } from "@/lib/validators";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const { id } = await context.params;
    const body = await request.json();
    const parsed = productSchema.partial().safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid product update" },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const product = await prisma.product.update({
      where: { id },
      data: {
        ...(d.name !== undefined ? { name: d.name } : {}),
        ...(d.categoryId !== undefined ? { categoryId: d.categoryId } : {}),
        ...(d.shortSummary !== undefined ? { shortSummary: d.shortSummary } : {}),
        ...(d.description !== undefined ? { description: d.description } : {}),
        ...(d.images !== undefined ? { images: JSON.stringify(d.images) } : {}),
        ...(d.specifications !== undefined
          ? { specifications: JSON.stringify(d.specifications) }
          : {}),
        ...(d.packagingInfo !== undefined ? { packagingInfo: d.packagingInfo } : {}),
        ...(d.variations !== undefined ? { variations: JSON.stringify(d.variations) } : {}),
        ...(d.moq !== undefined ? { moq: d.moq || null } : {}),
        ...(d.hsnCode !== undefined ? { hsnCode: d.hsnCode || null } : {}),
        ...(d.origin !== undefined ? { origin: d.origin } : {}),
        ...(d.isFeatured !== undefined ? { isFeatured: d.isFeatured } : {}),
        ...(d.isPublished !== undefined ? { isPublished: d.isPublished } : {}),
        ...(d.seoTitle !== undefined ? { seoTitle: d.seoTitle || null } : {}),
        ...(d.seoDescription !== undefined
          ? { seoDescription: d.seoDescription || null }
          : {}),
      },
      include: { category: true },
    });

    return NextResponse.json({ product });
  } catch (error) {
    console.error("Admin product update error:", error);
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 });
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
    await prisma.product.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Admin product delete error:", error);
    return NextResponse.json({ error: "Failed to delete product" }, { status: 500 });
  }
}
