import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const settings = await prisma.siteSettings.findUnique({
    where: { id: "default" },
  });
  return NextResponse.json({ settings });
}

export async function PATCH(request: Request) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await request.json();
    const settings = await prisma.siteSettings.upsert({
      where: { id: "default" },
      update: {
        companyName: body.companyName,
        tagline: body.tagline,
        heroSubtitle: body.heroSubtitle,
        aboutIntro: body.aboutIntro,
        contactEmail: body.contactEmail,
        contactPhone: body.contactPhone,
        whatsappNumber: body.whatsappNumber,
        officeAddress: body.officeAddress,
        linkedinUrl: body.linkedinUrl || null,
        twitterUrl: body.twitterUrl || null,
        facebookUrl: body.facebookUrl || null,
        instagramUrl: body.instagramUrl || null,
        llpNumber: body.llpNumber || null,
        iecNumber: body.iecNumber || null,
        gstinNumber: body.gstinNumber || null,
        googleAnalyticsId: body.googleAnalyticsId || null,
        seoTitle: body.seoTitle,
        seoDescription: body.seoDescription,
      },
      create: {
        id: "default",
        aboutIntro: body.aboutIntro || "",
      },
    });
    return NextResponse.json({ settings });
  } catch (error) {
    console.error("Settings update error:", error);
    return NextResponse.json({ error: "Failed to update settings" }, { status: 500 });
  }
}
