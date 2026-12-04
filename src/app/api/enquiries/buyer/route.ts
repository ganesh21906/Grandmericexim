import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { buyerEnquirySchema } from "@/lib/validators";
import { generateReferenceId } from "@/lib/utils";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { getCurrentUser } from "@/lib/auth";
import { sendEmail, getAdminNotificationEmail } from "@/lib/email";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rl = checkRateLimit(`buyer:${ip}`, 8, 60_000 * 10);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: `Too many submissions. Please wait ${rl.retryAfterSeconds}s.` },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const parsed = buyerEnquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Please check all required fields." },
        { status: 400 }
      );
    }

    const user = await getCurrentUser();
    const referenceId = generateReferenceId("RFQ");
    const d = parsed.data;

    const enquiry = await prisma.buyerEnquiry.create({
      data: {
        referenceId,
        userId: user?.id ?? null,
        buyerName: d.buyerName,
        country: d.country,
        contactPerson: d.contactPerson,
        email: d.email.toLowerCase(),
        phone: d.phone,
        productRequired: d.productRequired,
        specifications: d.specifications,
        estimatedQuantity: d.estimatedQuantity,
        destinationCountry: d.destinationCountry,
        packagingRequirements: d.packagingRequirements || null,
        additionalNotes: d.additionalNotes || null,
        documentUrl: d.documentUrl || null,
        status: "NEW",
      },
    });

    // Notify Admin
    await sendEmail({
      to: getAdminNotificationEmail(),
      subject: `[New Buyer RFQ ${referenceId}] ${d.productRequired} — ${d.buyerName}`,
      text: `New International Buyer Enquiry Received\n\nReference ID: ${referenceId}\nBuyer/Company: ${d.buyerName}\nContact: ${d.contactPerson}\nEmail: ${d.email}\nPhone/WhatsApp: ${d.phone}\nOrigin Country: ${d.country}\nDestination Country: ${d.destinationCountry}\nProduct Required: ${d.productRequired}\nEstimated Quantity: ${d.estimatedQuantity}\nSpecifications:\n${d.specifications}\n\nPackaging Requirements: ${d.packagingRequirements || "N/A"}\nAdditional Notes: ${d.additionalNotes || "N/A"}`,
    });

    // Acknowledge Buyer
    await sendEmail({
      to: d.email,
      subject: `GRANDMERIC EXIM — Quotation Request Received (${referenceId})`,
      text: `Dear ${d.contactPerson},\n\nThank you for submitting your quotation request to GRANDMERIC EXIM.\n\nReference Number: ${referenceId}\nProduct Required: ${d.productRequired}\nEstimated Quantity: ${d.estimatedQuantity}\nDestination: ${d.destinationCountry}\n\nOur international trade coordination team will review your requirements and respond promptly.\n\nWarm regards,\nGRANDMERIC EXIM\nTamil Nadu, India`,
    });

    return NextResponse.json({
      referenceId: enquiry.referenceId,
      message: "Your quotation request has been received.",
    });
  } catch (error) {
    console.error("Buyer enquiry error:", error);
    return NextResponse.json(
      { error: "Unable to submit enquiry. Please try again." },
      { status: 500 }
    );
  }
}
