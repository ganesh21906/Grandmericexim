import type { Metadata } from "next";
import Link from "next/link";
import { Building2, CheckCircle2, Globe2, MapPin, Search } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { DIRECTORY_CATEGORY_LABELS } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Global Business Directory",
  description:
    "Search Indian manufacturers, suppliers, wholesalers, exporters, importers, and international distributors in the GRANDMERIC EXIM Business Directory.",
};

export const dynamic = "force-dynamic";

export default async function DirectoryPage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    category?: string;
    country?: string;
    location?: string;
  }>;
}) {
  const { q = "", category = "", country = "", location = "" } = await searchParams;
  const query = q.trim();
  const cat = category.trim();
  const ctry = country.trim();
  const loc = location.trim();

  if (query || cat || ctry || loc) {
    await prisma.siteSettings
      .update({
        where: { id: "default" },
        data: { directorySearches: { increment: 1 } },
      })
      .catch(() => {});
  }

  const listings = await prisma.directoryListing
    .findMany({
      where: {
        isPublished: true,
        ...(cat ? { category: cat } : {}),
        ...(ctry ? { country: { contains: ctry } } : {}),
        ...(loc ? { location: { contains: loc } } : {}),
        ...(query
          ? {
              OR: [
                { companyName: { contains: query } },
                { products: { contains: query } },
                { productCategory: { contains: query } },
                { location: { contains: query } },
                { country: { contains: query } },
              ],
            }
          : {}),
      },
      orderBy: [
        { isFeatured: "desc" },
        { isVerified: "desc" },
        { companyName: "asc" },
      ],
    })
    .catch(() => []);

  return (
    <div className="bg-[#F8F9FB] min-h-screen">
      <section className="border-b border-slate-200 bg-white">
        <div className="corporate-container py-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
                Free B2B Discovery
              </p>
              <h1 className="mt-2 font-serif fluid-h1 font-semibold text-[#0B1B2B]">
                Global Business Directory
              </h1>
              <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-600">
                A curated directory connecting Indian manufacturers, suppliers,
                wholesalers, exporters, importers, and international distributors.
              </p>
            </div>
            <Link
              href="/become-supplier"
              className="inline-flex items-center justify-center min-h-[44px] rounded-md border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 shrink-0"
            >
              Apply for Supplier Listing
            </Link>
          </div>

          {/* Search & Filters */}
          <form
            method="GET"
            action="/directory"
            className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5"
          >
            <div className="relative lg:col-span-2">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                name="q"
                defaultValue={query}
                placeholder="Company name, product, or category..."
                className="w-full rounded-md border border-slate-300 bg-white pl-9 pr-3 py-2.5 text-sm focus:border-[#0B1B2B] focus:outline-none"
              />
            </div>

            <select
              name="category"
              defaultValue={cat}
              className="rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-[#0B1B2B] focus:outline-none"
            >
              <option value="">All Business Types</option>
              {Object.entries(DIRECTORY_CATEGORY_LABELS).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>

            <input
              type="text"
              name="country"
              defaultValue={ctry}
              placeholder="Country (e.g., India, Nigeria)"
              className="rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-[#0B1B2B] focus:outline-none"
            />

            <div className="flex gap-2">
              <input
                type="text"
                name="location"
                defaultValue={loc}
                placeholder="City / State"
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-[#0B1B2B] focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-md bg-[#0B1B2B] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#152c44]"
              >
                Search
              </button>
            </div>
          </form>
        </div>
      </section>

      <section className="py-12">
        <div className="corporate-container">
          <div className="mb-6 flex items-center justify-between text-xs text-slate-500">
            <span>
              Showing <strong>{listings.length}</strong>{" "}
              {listings.length === 1 ? "business profile" : "business profiles"}
            </span>
            {(query || cat || ctry || loc) && (
              <Link href="/directory" className="font-semibold text-[#0B1B2B] underline">
                Reset filters
              </Link>
            )}
          </div>

          {listings.length === 0 ? (
            <div className="rounded-lg border border-slate-200 bg-white p-12 text-center space-y-3">
              <Building2 className="mx-auto h-8 w-8 text-slate-400" />
              <h2 className="text-lg font-semibold text-[#0B1B2B]">
                No directory listings match your search
              </h2>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Try broadening your search terms or submit a sourcing enquiry
                for custom partner matching.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {listings.map((item) => (
                <article
                  key={item.id}
                  className="rounded-lg border border-slate-200 bg-white p-6 flex flex-col justify-between hover:border-[#0B1B2B]/30 transition-colors"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="rounded bg-slate-100 px-2.5 py-1 text-xs font-semibold text-[#0B1B2B]">
                        {DIRECTORY_CATEGORY_LABELS[item.category] || item.category}
                      </span>
                      {item.isVerified && (
                        <span className="inline-flex items-center gap-1 rounded bg-teal-50 px-2.5 py-0.5 text-xs font-medium text-teal-800 border border-teal-200">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Verified Profile
                        </span>
                      )}
                    </div>

                    <Link href={`/directory/${item.slug}`}>
                      <h2 className="text-lg font-semibold text-[#0B1B2B] hover:text-amber-700 transition-colors">
                        {item.companyName}
                      </h2>
                    </Link>

                    <div className="mt-1.5 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {item.location}, {item.country}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Globe2 className="h-3.5 w-3.5" />
                        {item.productCategory}
                      </span>
                    </div>

                    <p className="mt-3 text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {item.description}
                    </p>

                    <div className="mt-3 text-xs text-slate-600">
                      <span className="font-semibold text-slate-800">
                        Products / Focus:
                      </span>{" "}
                      {item.products}
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <Link
                      href={`/directory/${item.slug}`}
                      className="text-xs font-semibold text-[#0B1B2B] hover:underline"
                    >
                      View Full Profile &rarr;
                    </Link>
                    <Link
                      href={`/request-quote?product=${encodeURIComponent(item.productCategory)}`}
                      className="text-xs font-semibold text-amber-700 hover:underline"
                    >
                      Trade Enquiry
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
