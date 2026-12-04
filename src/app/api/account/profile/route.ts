import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export async function PATCH(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const updated = await prisma.user.update({
      where: { id: user.id },
      data: {
        name: typeof body.name === "string" && body.name.trim() ? body.name.trim() : user.name,
        companyName: typeof body.companyName === "string" ? body.companyName.trim() : user.companyName,
        country: typeof body.country === "string" ? body.country.trim() : user.country,
        phone: typeof body.phone === "string" ? body.phone.trim() : user.phone,
        businessRole: typeof body.businessRole === "string" ? body.businessRole : user.businessRole,
        contactPreferences: body.contactPreferences
          ? JSON.stringify(body.contactPreferences)
          : user.contactPreferences,
      },
      select: {
        id: true,
        name: true,
        email: true,
        companyName: true,
        country: true,
        phone: true,
        businessRole: true,
        contactPreferences: true,
      },
    });

    return NextResponse.json({ user: updated });
  } catch (error) {
    console.error("Profile update error:", error);
    return NextResponse.json({ error: "Failed to update profile." }, { status: 500 });
  }
}
