import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AccountPortalClient } from "@/components/AccountPortalClient";

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login?next=/account");
  }

  const [savedProducts, savedListings, enquiries] = await Promise.all([
    prisma.savedProduct.findMany({
      where: { userId: user.id },
      include: {
        product: { select: { id: true, name: true, slug: true, origin: true } },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.savedListing.findMany({
      where: { userId: user.id },
      include: {
        listing: {
          select: {
            id: true,
            companyName: true,
            slug: true,
            country: true,
            location: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.buyerEnquiry.findMany({
      where: { OR: [{ userId: user.id }, { email: user.email }] },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return (
    <AccountPortalClient
      user={user}
      savedProducts={savedProducts}
      savedListings={savedListings}
      enquiries={enquiries.map((e) => ({
        ...e,
        createdAt: e.createdAt.toISOString(),
      }))}
    />
  );
}
