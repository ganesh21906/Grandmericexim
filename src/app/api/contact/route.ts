import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { contactMessageSchema } from "@/lib/validators";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { sendEmail, getAdminNotificationEmail } from "@/lib/email";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rl = checkRateLimit(`contact:${ip}`, 8, 60_000 * 10);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: `Too many messages. Please wait ${rl.retryAfterSeconds}s.` },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const parsed = contactMessageSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid input" },
        { status: 400 }
      );
    }

    const d = parsed.data;
    await prisma.contactMessage.create({
      data: {
        name: d.name,
        company: d.company || null,
        email: d.email.toLowerCase(),
        phone: d.phone || null,
        country: d.country || null,
        subject: d.subject,
        message: d.message,
      },
    });

    await sendEmail({
      to: getAdminNotificationEmail(),
      subject: `[Contact Form] ${d.subject} — ${d.name}`,
      text: `New Contact Message\n\nFrom: ${d.name} (${d.company || "N/A"})\nEmail: ${d.email}\nPhone: ${d.phone || "N/A"}\nCountry: ${d.country || "N/A"}\nSubject: ${d.subject}\n\nMessage:\n${d.message}`,
    });

    return NextResponse.json({
      message: "Your message has been sent. We will respond shortly.",
    });
  } catch (error) {
    console.error("Contact error:", error);
    return NextResponse.json(
      { error: "Unable to send message." },
      { status: 500 }
    );
  }
}
