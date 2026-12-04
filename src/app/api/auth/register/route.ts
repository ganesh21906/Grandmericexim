import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashPassword, createSessionToken, setSessionCookie } from "@/lib/auth";
import { registerSchema } from "@/lib/validators";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { sendEmail } from "@/lib/email";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rl = checkRateLimit(`register:${ip}`, 8, 60_000 * 5);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: `Too many requests. Try again in ${rl.retryAfterSeconds}s.` },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid input" },
        { status: 400 }
      );
    }

    const email = parsed.data.email.toLowerCase();
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 }
      );
    }

    const freePlan = await prisma.membershipPlan.findFirst({
      where: { isDefault: true },
    });

    const passwordHash = await hashPassword(parsed.data.password);
    const user = await prisma.user.create({
      data: {
        name: parsed.data.name,
        email,
        passwordHash,
        companyName: parsed.data.companyName || null,
        country: parsed.data.country || null,
        phone: parsed.data.phone || null,
        businessRole: parsed.data.businessRole,
        role: "USER",
        status: "ACTIVE",
        membershipPlanId: freePlan?.id ?? null,
        contactPreferences: JSON.stringify({
          emailUpdates: true,
          whatsappUpdates: false,
          enquiryAlerts: true,
        }),
      },
    });

    const token = await createSessionToken({
      userId: user.id,
      email: user.email,
      role: user.role,
      name: user.name,
    });
    await setSessionCookie(token);

    await sendEmail({
      to: user.email,
      subject: "Welcome to GRANDMERIC EXIM Trade Portal",
      text: `Dear ${user.name},\n\nThank you for registering a free trade account with GRANDMERIC EXIM.\nYou can now save products, bookmark directory profiles, and track your enquiries.\n\nRegards,\nGRANDMERIC EXIM\nTamil Nadu, India`,
    });

    return NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Register error:", error);
    return NextResponse.json(
      { error: "Unable to create account." },
      { status: 500 }
    );
  }
}
