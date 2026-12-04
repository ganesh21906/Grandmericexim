import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin, Search } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { safeJsonParse } from "@/lib/utils";
import { EnquiryTriggerButton } from "@/components/EnquiryTriggerButton";
import { FALLBACK_CATEGORIES, FALLBACK_PRODUCTS } from "@/lib/fallback-data";

export const metadata: Metadata = {
  title: "Products Catalogue",
  description:
    "Explore export-grade Indian products coordinated by GRANDMERIC EXIM LLP, starting with Safety Matches from Kovilpatti, Tamil Nadu, India.",
};

export const dynamic = "force-dynamic";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const { q = "", category = "" } = await searchParams;
  const query = q.trim();
  const catSlug = category.trim();

  const [categories, products] = await Promise.all([
    prisma.category
      .findMany({
        where: { isActive: true },
        orderBy: { sortOrder: "asc" },
      })
      .catch(() => FALLBACK_CATEGORIES),
    prisma.product
      .findMany({
        where: {
          isPublished: true,
          ...(catSlug ? { category: { slug: catSlug } } : {}),
          ...(query
            ? {
                OR: [
                  { name: { contains: query } },
                  { shortSummary: { contains: query } },
                  { origin: { contains: query } },
                ],
              }
            : {}),
        },
        include: { category: true },
        orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
      })
      .catch(() => FALLBACK_PRODUCTS),
  ]);

  return (
    <div className="bg-[#F8F9FB] min-h-screen">
      {/* Header */}
      <section className="border-b border-slate-200 bg-white">
        <div className="corporate-container py-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
                Export Product Catalogue
              </p>
              <h1 className="mt-2 font-serif fluid-h1 font-semibold text-[#0B1B2B]">
                Indian Products for Global Markets
              </h1>
              <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-600">
                All products are sourced through coordinated Indian
                manufacturing partners. Unconfirmed specifications are marked{" "}
                <em>Available on request</em>.
              </p>
            </div>
            <Link
              href="/request-quote"
              className="inline-flex items-center justify-center min-h-[44px] rounded-md border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 shrink-0"
            >
              Full-Page Custom RFQ
            </Link>
          </div>

          {/* Search & Category Filter */}
          <form
            method="GET"
            action="/products"
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <div className="relative flex-1 max-w-md">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="text"
                name="q"
                aria-label="Search products"
                defaultValue={query}
                placeholder="Search products, specifications, or origin..."
                className="w-full min-h-[44px] rounded-md border border-slate-300 bg-white pl-9 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B1B2B] focus:outline-none"
              />
            </div>

            <select
              name="category"
              aria-label="Filter by category"
              defaultValue={catSlug}
              className="min-h-[44px] rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B1B2B] focus:outline-none"
            >
              <option value="">All Categories</option>
              {categories.map((c) => (
                <option key={c.id} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>

            <button
              type="submit"
              className="min-h-[44px] rounded-md bg-[#0B1B2B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#152c44] transition-colors"
            >
              Filter
            </button>
          </form>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-12">
        <div className="corporate-container">
          {products.length === 0 ? (
            <div className="rounded-lg border border-slate-200 bg-white p-10 sm:p-12 text-center space-y-3">
              <h2 className="text-lg font-semibold text-[#0B1B2B]">
                No matching products found
              </h2>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Looking for a specific Indian product or custom specification?
                Submit a buyer enquiry and our sourcing team will respond.
              </p>
              <div className="pt-2">
                <Link
                  href="/request-quote"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] rounded-md bg-[#0B1B2B] px-5 py-2.5 text-sm font-semibold text-white"
                >
                  <span>Request Custom Sourcing</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => {
                const images = safeJsonParse<string[]>(product.images, []);
                const thumb = images[0] || "/images/safety-matches-wooden.jpg";
                return (
                  <article
                    key={product.id}
                    className="flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white hover:shadow-md transition-shadow"
                  >
                    <Link
                      href={`/products/${product.slug}`}
                      className="relative block aspect-[4/3] w-full overflow-hidden bg-slate-100"
                    >
                      <Image
                        src={thumb}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover hover:scale-[1.02] transition-transform duration-300"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold uppercase tracking-wider text-amber-700">
                          {product.category.name}
                        </span>
                        <span className="inline-flex items-center gap-1 text-slate-500 truncate">
                          <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                          {product.origin}
                        </span>
                      </div>

                      <Link href={`/products/${product.slug}`} className="mt-2">
                        <h2 className="text-lg font-semibold text-[#0B1B2B] hover:text-amber-700 transition-colors">
                          {product.name}
                        </h2>
                      </Link>

                      <p className="mt-2 text-sm text-slate-600 flex-1 leading-relaxed">
                        {product.shortSummary}
                      </p>

                      {/* Verified Spec Grid */}
                      <dl className="mt-4 space-y-1.5 rounded-md border border-slate-100 bg-slate-50 p-3 text-xs">
                        <div className="flex justify-between gap-2">
                          <dt className="text-slate-500 shrink-0">MOQ</dt>
                          <dd className="font-medium text-slate-800 text-right truncate">
                            {product.moq || "Available on request"}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-2">
                          <dt className="text-slate-500 shrink-0">HSN Code</dt>
                          <dd className="font-medium text-slate-800 text-right truncate">
                            {product.hsnCode || "Available on request"}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-2">
                          <dt className="text-slate-500 shrink-0">Packaging</dt>
                          <dd className="font-medium text-slate-800 text-right truncate max-w-[190px]">
                            {product.packagingInfo || "Available on request"}
                          </dd>
                        </div>
                      </dl>

                      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                        <Link
                          href={`/products/${product.slug}`}
                          className="inline-flex items-center min-h-[40px] text-xs font-semibold text-[#0B1B2B] hover:underline"
                        >
                          Full Specifications &rarr;
                        </Link>
                        <EnquiryTriggerButton
                          productName={product.name}
                          productOrigin={product.origin}
                          label="Request Quotation"
                        />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
