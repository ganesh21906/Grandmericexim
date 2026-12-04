import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Globe2, Mail, MapPin, Phone } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { DIRECTORY_CATEGORY_LABELS } from "@/lib/utils";
import { getCurrentUser } from "@/lib/auth";
import { SaveButton } from "@/components/SaveButton";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const listing = await prisma.directoryListing.findUnique({ where: { slug } });
  if (!listing) return { title: "Listing Not Found" };
  return {
    title: `${listing.companyName} — Business Directory`,
    description: listing.description,
  };
}

export default async function DirectoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [listing, user] = await Promise.all([
    prisma.directoryListing.findUnique({ where: { slug, isPublished: true } }),
    getCurrentUser(),
  ]);

  if (!listing) {
    notFound();
  }

  await prisma.directoryListing
    .update({
      where: { id: listing.id },
      data: { viewCount: { increment: 1 } },
    })
    .catch(() => {});

  const isSaved = user
    ? !!(await prisma.savedListing.findUnique({
        where: { userId_listingId: { userId: user.id, listingId: listing.id } },
      }))
    : false;

  return (
    <div className="bg-[#F8F9FB] py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/directory"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#0B1B2B] mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Business Directory</span>
        </Link>

        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-10 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-2">
                <span className="rounded bg-slate-100 px-2.5 py-1 text-xs font-semibold text-[#0B1B2B]">
                  {DIRECTORY_CATEGORY_LABELS[listing.category] || listing.category}
                </span>
                {listing.isVerified && (
                  <span className="inline-flex items-center gap-1 rounded bg-teal-50 px-2.5 py-1 text-xs font-medium text-teal-800 border border-teal-200">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Verified Profile
                  </span>
                )}
              </div>
              <h1 className="font-serif text-3xl font-semibold text-[#0B1B2B]">
                {listing.companyName}
              </h1>
              <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-slate-400" />
                  {listing.location}, {listing.country}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Globe2 className="h-4 w-4 text-slate-400" />
                  {listing.productCategory}
                </span>
              </div>
            </div>

            <SaveButton
              type="listing"
              targetId={listing.id}
              initialSaved={isSaved}
              isAuthenticated={!!user}
            />
          </div>

          <div className="border-t border-slate-100 pt-6 space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-700">
              Business Overview
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              {listing.description}
            </p>
          </div>

          <div className="rounded-lg bg-slate-50 border border-slate-200 p-5 space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Products &amp; Capabilities
            </div>
            <p className="text-sm text-slate-800">{listing.products}</p>
          </div>

          {(listing.contactEmail || listing.contactPhone || listing.website) && (
            <div className="border-t border-slate-100 pt-6 space-y-3">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-700">
                Published Contact Details
              </h2>
              <div className="flex flex-wrap gap-6 text-sm text-slate-600">
                {listing.contactEmail && (
                  <a
                    href={`mailto:${listing.contactEmail}`}
                    className="inline-flex items-center gap-2 hover:text-[#0B1B2B]"
                  >
                    <Mail className="h-4 w-4 text-amber-700" />
                    <span>{listing.contactEmail}</span>
                  </a>
                )}
                {listing.contactPhone && (
                  <span className="inline-flex items-center gap-2">
                    <Phone className="h-4 w-4 text-amber-700" />
                    <span>{listing.contactPhone}</span>
                  </span>
                )}
                {listing.website && (
                  <a
                    href={listing.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#0B1B2B] underline"
                  >
                    <Globe2 className="h-4 w-4" />
                    <span>Website</span>
                  </a>
                )}
              </div>
            </div>
          )}

          <div className="border-t border-slate-100 pt-6 flex flex-wrap gap-3">
            <Link
              href={`/request-quote?product=${encodeURIComponent(listing.productCategory)}`}
              className="rounded-md bg-[#0B1B2B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#152c44]"
            >
              Enquire Through GRANDMERIC EXIM
            </Link>
            <Link
              href="/contact"
              className="rounded-md border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Contact Trade Desk
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
