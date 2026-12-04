import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

function csvEscape(val: string | null | undefined): string {
  const s = (val ?? "").replace(/"/g, '""');
  return `"${s}"`;
}

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const buyers = await prisma.buyerEnquiry.findMany({
    orderBy: { createdAt: "desc" },
  });

  const header = [
    "Reference ID",
    "Date",
    "Status",
    "Buyer / Company",
    "Contact Person",
    "Email",
    "Phone / WhatsApp",
    "Country",
    "Destination Country",
    "Product Required",
    "Estimated Quantity",
    "Specifications",
    "Packaging Requirements",
    "Internal Notes",
  ].join(",");

  const rows = buyers.map((b) =>
    [
      csvEscape(b.referenceId),
      csvEscape(b.createdAt.toISOString()),
      csvEscape(b.status),
      csvEscape(b.buyerName),
      csvEscape(b.contactPerson),
      csvEscape(b.email),
      csvEscape(b.phone),
      csvEscape(b.country),
      csvEscape(b.destinationCountry),
      csvEscape(b.productRequired),
      csvEscape(b.estimatedQuantity),
      csvEscape(b.specifications),
      csvEscape(b.packagingRequirements),
      csvEscape(b.internalNotes),
    ].join(",")
  );

  const csv = [header, ...rows].join("\n");
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="grandmeric-buyer-enquiries-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
