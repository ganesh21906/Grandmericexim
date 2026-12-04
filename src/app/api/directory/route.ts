import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q")?.trim() || "";
    const category = searchParams.get("category")?.trim() || "";
    const country = searchParams.get("country")?.trim() || "";
    const location = searchParams.get("location")?.trim() || "";
    const productCategory = searchParams.get("productCategory")?.trim() || "";

    if (q || category || country || location || productCategory) {
      await prisma.siteSettings
        .update({
          where: { id: "default" },
          data: { directorySearches: { increment: 1 } },
        })
        .catch(() => {});
    }

    const listings = await prisma.directoryListing.findMany({
      where: {
        isPublished: true,
        ...(category ? { category } : {}),
        ...(country ? { country: { contains: country } } : {}),
        ...(location ? { location: { contains: location } } : {}),
        ...(productCategory
          ? { productCategory: { contains: productCategory } }
          : {}),
        ...(q
          ? {
              OR: [
                { companyName: { contains: q } },
                { products: { contains: q } },
                { productCategory: { contains: q } },
                { location: { contains: q } },
                { country: { contains: q } },
              ],
            }
          : {}),
      },
      orderBy: [{ isFeatured: "desc" }, { isVerified: "desc" }, { companyName: "asc" }],
    });

    return NextResponse.json({ listings });
  } catch (error) {
    console.error("Directory GET error:", error);
    return NextResponse.json(
      { error: "Failed to search directory" },
      { status: 500 }
    );
  }
}
