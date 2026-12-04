import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { slugify } from "@/lib/utils";
import { sendEmail } from "@/lib/email";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const { id } = await context.params;
    const body = await request.json();

    const updated = await prisma.supplierApplication.update({
      where: { id },
      data: {
        ...(body.status ? { status: body.status } : {}),
        ...(body.internalNotes !== undefined
          ? { internalNotes: body.internalNotes }
          : {}),
      },
    });

    // Optional: Publish approved supplier to Business Directory
    if (body.publishToDirectory === true && updated.status === "APPROVED") {
      const baseSlug = slugify(updated.businessName);
      const exists = await prisma.directoryListing.findUnique({
        where: { slug: baseSlug },
      });
      if (!exists) {
        const mappedCat =
          updated.businessType === "MANUFACTURER"
            ? "INDIAN_MANUFACTURER"
            : updated.businessType === "WHOLESALER"
              ? "WHOLESALER"
              : updated.businessType === "EXPORTER"
                ? "EXPORTER"
                : "INDIAN_SUPPLIER";
        await prisma.directoryListing.create({
          data: {
            companyName: updated.businessName,
            slug: baseSlug,
            category: mappedCat,
            productCategory: updated.productCategory,
            products: updated.productsSupplied,
            country: updated.country,
            location: updated.location,
            description: updated.businessIntroduction,
            website: updated.website,
            contactEmail: updated.email,
            contactPhone: updated.phone,
            isVerified: true,
            isPublished: true,
          },
        });
      }
    }

    if (body.notifySupplier && body.status) {
      await sendEmail({
        to: updated.email,
        subject: `GRANDMERIC EXIM — Supplier Application Update (${updated.referenceId})`,
        text: `Dear ${updated.contactPerson},\n\nThe status of your supplier registration (${updated.referenceId}) for ${updated.businessName} has been updated to: ${updated.status}.\n\nRegards,\nGRANDMERIC EXIM`,
      });
    }

    return NextResponse.json({ supplier: updated });
  } catch (error) {
    console.error("Supplier update error:", error);
    return NextResponse.json({ error: "Failed to update supplier" }, { status: 500 });
  }
}
