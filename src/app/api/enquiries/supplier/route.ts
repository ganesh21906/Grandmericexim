import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { supplierApplicationSchema } from "@/lib/validators";
import { generateReferenceId } from "@/lib/utils";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { sendEmail, getAdminNotificationEmail } from "@/lib/email";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rl = checkRateLimit(`supplier:${ip}`, 8, 60_000 * 10);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: `Too many submissions. Please wait ${rl.retryAfterSeconds}s.` },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const parsed = supplierApplicationSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Please check all required fields." },
        { status: 400 }
      );
    }

    const referenceId = generateReferenceId("SUP");
    const d = parsed.data;

    const app = await prisma.supplierApplication.create({
      data: {
        referenceId,
        businessName: d.businessName,
        contactPerson: d.contactPerson,
        email: d.email.toLowerCase(),
        phone: d.phone,
        country: d.country,
        location: d.location,
        productCategory: d.productCategory,
        productsSupplied: d.productsSupplied,
        businessType: d.businessType,
        productionCapacity: d.productionCapacity || null,
        website: d.website || null,
        catalogueUrl: d.catalogueUrl || null,
        businessIntroduction: d.businessIntroduction,
        additionalInfo: d.additionalInfo || null,
        status: "PENDING",
      },
    });

    await sendEmail({
      to: getAdminNotificationEmail(),
      subject: `[New Supplier Application ${referenceId}] ${d.businessName}`,
      text: `New Supplier Registration Received\n\nReference ID: ${referenceId}\nBusiness Name: ${d.businessName}\nType: ${d.businessType}\nContact: ${d.contactPerson}\nEmail: ${d.email}\nPhone: ${d.phone}\nLocation: ${d.location}, ${d.country}\nCategory: ${d.productCategory}\nProducts: ${d.productsSupplied}\nCapacity: ${d.productionCapacity || "N/A"}\n\nIntroduction:\n${d.businessIntroduction}`,
    });

    await sendEmail({
      to: d.email,
      subject: `GRANDMERIC EXIM — Supplier Registration Received (${referenceId})`,
      text: `Dear ${d.contactPerson},\n\nThank you for registering ${d.businessName} with GRANDMERIC EXIM's sourcing network.\n\nReference ID: ${referenceId}\nStatus: Pending Review\n\nOur sourcing team will review your capabilities and product details and reach out regarding potential export alignment.\n\nRegards,\nGRANDMERIC EXIM\nTamil Nadu, India`,
    });

    return NextResponse.json({
      referenceId: app.referenceId,
      message: "Supplier application submitted successfully.",
    });
  } catch (error) {
    console.error("Supplier application error:", error);
    return NextResponse.json(
      { error: "Unable to submit supplier registration." },
      { status: 500 }
    );
  }
}
