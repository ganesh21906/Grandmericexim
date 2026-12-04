import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [
    buyerTotal,
    buyerNew,
    supplierTotal,
    supplierPending,
    userTotal,
    productAgg,
    directoryTotal,
    settings,
    contactUnread,
    recentBuyers,
    recentSuppliers,
    recentEmails,
  ] = await Promise.all([
    prisma.buyerEnquiry.count(),
    prisma.buyerEnquiry.count({ where: { status: "NEW" } }),
    prisma.supplierApplication.count(),
    prisma.supplierApplication.count({ where: { status: "PENDING" } }),
    prisma.user.count(),
    prisma.product.aggregate({ _sum: { viewCount: true }, _count: true }),
    prisma.directoryListing.count(),
    prisma.siteSettings.findUnique({ where: { id: "default" } }),
    prisma.contactMessage.count({ where: { status: "UNREAD" } }),
    prisma.buyerEnquiry.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
    prisma.supplierApplication.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
    prisma.emailLog.findMany({ orderBy: { createdAt: "desc" }, take: 8 }),
  ]);

  return NextResponse.json({
    metrics: {
      totalEnquiries: buyerTotal + supplierTotal,
      buyerTotal,
      buyerNew,
      supplierTotal,
      supplierPending,
      userTotal,
      productCount: productAgg._count,
      productViews: productAgg._sum.viewCount ?? 0,
      directoryTotal,
      directorySearches: settings?.directorySearches ?? 0,
      contactUnread,
    },
    recentBuyers,
    recentSuppliers,
    recentEmails,
  });
}
