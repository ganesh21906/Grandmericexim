import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Globe2,
  MapPin,
  Ship,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { safeJsonParse } from "@/lib/utils";
import { EnquiryTriggerButton } from "@/components/EnquiryTriggerButton";
import { FALLBACK_CATEGORIES, FALLBACK_PRODUCTS } from "@/lib/fallback-data";

export const dynamic = "force-dynamic";

const VALUE_PILLARS = [
  {
    num: "01",
    title: "Direct Manufacturing Cluster Access",
    description:
      "Established coordination with Tamil Nadu production units, beginning with Kovilpatti safety match manufacturers.",
  },
  {
    num: "02",
    title: "Transparent Merchant-Exporter Model",
    description:
      "Clear role distinction between GRANDMERIC EXIM as merchant exporter and independent manufacturing partners.",
  },
  {
    num: "03",
    title: "Specification & Packaging Alignment",
    description:
      "Structured coordination of stick counts, box board GSM, private-label printing, and export carton standards.",
  },
  {
    num: "04",
    title: "Responsive Cross-Border Coordination",
    description:
      "Single-point trade communication from initial RFQ intake through sample alignment and quotation.",
  },
];

export default async function HomePage() {
  const [settings, categories, featuredProducts] = await Promise.all([
    prisma.siteSettings.findUnique({ where: { id: "default" } }).catch(() => null),
    prisma.category
      .findMany({
        where: { isActive: true },
        include: { _count: { select: { products: true } } },
        orderBy: { sortOrder: "asc" },
      })
      .catch(() => FALLBACK_CATEGORIES),
    prisma.product
      .findMany({
        where: { isPublished: true, isFeatured: true },
        include: { category: true },
        take: 3,
        orderBy: { createdAt: "desc" },
      })
      .catch(() => FALLBACK_PRODUCTS),
  ]);

  const tagline =
    settings?.tagline || "Connecting Indian Products to Global Markets.";
  const heroSubtitle =
    settings?.heroSubtitle ||
    "Your trusted connection to Indian sourcing, international trade and global business opportunities.";

  return (
    <div className="bg-[#F8F9FB]">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-[#0B1B2B] text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-trade.jpg"
            alt="International maritime container port and global trade vessel"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1B2B] via-[#0B1B2B]/90 to-[#0B1B2B]/45" />
        </div>

        <div className="relative corporate-container py-20 sm:py-28 lg:py-32 min-[2560px]:py-40">
          <div className="max-w-3xl space-y-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium tracking-wide text-slate-200 backdrop-blur-sm">
              <Globe2 className="h-3.5 w-3.5 shrink-0 text-amber-300" aria-hidden="true" />
              <span>Kovilpatti, Tamil Nadu, India &bull; Merchant Export &amp; Sourcing</span>
            </div>

            <h1 className="font-serif fluid-hero-title font-semibold tracking-tight text-white">
              {tagline}
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-slate-200 max-w-2xl">
              {heroSubtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] rounded-md bg-white px-7 py-3 text-sm font-semibold text-[#0B1B2B] shadow-sm hover:bg-slate-100 transition-colors"
              >
                <span>Explore Products</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/become-supplier"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] rounded-md border border-white/30 bg-white/5 px-6 py-3 text-sm font-medium text-white hover:bg-white/15 transition-colors"
              >
                <span>Become Our Supplier</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Restrained Monochrome Trust-Information Bar */}
      <section aria-label="Verified company overview" className="border-b border-slate-200 bg-white">
        <div className="corporate-container py-5">
          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
            <div className="pt-2 sm:pt-0 sm:pr-4">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Headquarters
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[#0B1B2B]">
                Kovilpatti, Tamil Nadu, India
              </dd>
            </div>
            <div className="pt-3 sm:pt-0 sm:px-4">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Operating Model
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[#0B1B2B]">
                Merchant Exporter &amp; Sourcing
              </dd>
            </div>
            <div className="pt-3 sm:pt-0 sm:px-4">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Initial Product Focus
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[#0B1B2B]">
                Safety Matches (Export Grade)
              </dd>
            </div>
            <div className="pt-3 sm:pt-0 sm:pl-4">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Enquiry Desk
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[#0B1B2B]">
                Direct RFQ &amp; Supplier Coordination
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 3. Company Overview (Concise & Scannable) */}
      <section className="border-b border-slate-200 bg-white">
        <div className="corporate-container py-14 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
                Business Model
              </p>
              <h2 className="font-serif fluid-h2 font-semibold tracking-tight text-[#0B1B2B]">
                Connecting Indian Manufacturers with International Buyers
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                GRANDMERIC EXIM LLP is a Tamil Nadu-based merchant exporter and
                sourcing partner. We coordinate directly with specialized Indian
                factories—starting with Kovilpatti safety match producers—to
                supply global importers.
              </p>

              <ul className="space-y-3 pt-1 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong>Clear Role Distinction:</strong> We operate as a
                    merchant exporter, distinct from third-party manufacturers.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong>Specification Alignment:</strong> Direct coordination
                    on stick counts, packaging, and destination requirements.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong>Scalable Trade Network:</strong> Structured to
                    expand into additional Indian export categories over time.
                  </span>
                </li>
              </ul>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[#0B1B2B] hover:text-amber-700 transition-colors"
                >
                  <span>About our company &amp; leadership</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                <Image
                  src="/images/sourcing-facility.jpg"
                  alt="Organized export cartons palletized for international shipment"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Product Catalogue Preview */}
      <section className="py-14 sm:py-20">
        <div className="corporate-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
                Product Catalogue
              </p>
              <h2 className="mt-1 font-serif fluid-h2 font-semibold text-[#0B1B2B]">
                Export-Ready Sourcing Lines
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[#0B1B2B] hover:text-amber-700"
            >
              <span>View full catalogue</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {categories.length > 0 && (
            <div className="mb-8 flex flex-wrap gap-2">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/products?category=${cat.slug}`}
                  className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#0B1B2B] hover:border-[#0B1B2B]/40 transition-colors"
                >
                  <span>{cat.name}</span>
                  <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] text-slate-600">
                    {cat._count.products}
                  </span>
                </Link>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => {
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
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="font-semibold uppercase tracking-wider text-amber-700">
                        {product.category.name}
                      </span>
                      <span className="inline-flex items-center gap-1 truncate">
                        <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                        {product.origin}
                      </span>
                    </div>

                    <Link href={`/products/${product.slug}`} className="mt-2">
                      <h3 className="text-lg font-semibold text-[#0B1B2B] hover:text-amber-700 transition-colors">
                        {product.name}
                      </h3>
                    </Link>

                    <p className="mt-2 text-sm text-slate-600 line-clamp-2 flex-1">
                      {product.shortSummary}
                    </p>

                    <dl className="mt-4 grid grid-cols-2 gap-2 rounded-md border border-slate-100 bg-slate-50 p-3 text-xs">
                      <div>
                        <dt className="text-slate-500">MOQ</dt>
                        <dd className="font-medium text-slate-800 truncate">
                          {product.moq || "Available on request"}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-slate-500">HSN Code</dt>
                        <dd className="font-medium text-slate-800 truncate">
                          {product.hsnCode || "Available on request"}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                      <Link
                        href={`/products/${product.slug}`}
                        className="inline-flex items-center min-h-[40px] text-xs font-semibold text-[#0B1B2B] hover:underline"
                      >
                        View Specs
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
        </div>
      </section>

      {/* 5. Value Proposition (Structured Minimalist 2x2 Grid) */}
      <section className="border-y border-slate-200 bg-white py-14 sm:py-20">
        <div className="corporate-container">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
              Trade Standards
            </p>
            <h2 className="mt-1 font-serif fluid-h2 font-semibold text-[#0B1B2B]">
              Built for Credible Cross-Border Trade
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border border-slate-200 rounded-xl overflow-hidden divide-y md:divide-y-0 bg-white">
            {VALUE_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.num}
                className={`p-7 sm:p-8 space-y-2.5 ${
                  idx % 2 === 0 ? "md:border-r md:border-slate-200" : ""
                } ${idx < 2 ? "md:border-b md:border-slate-200" : ""}`}
              >
                <span className="inline-block font-mono text-xs font-semibold tracking-widest text-amber-700">
                  {pillar.num}
                </span>
                <h3 className="text-base sm:text-lg font-semibold text-[#0B1B2B]">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 max-w-md">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Dual Audience Section: Buyers & Suppliers */}
      <section className="py-14 sm:py-20">
        <div className="corporate-container">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-[#0B1B2B] p-6 sm:p-10 text-white flex flex-col justify-between">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-300">
                  <Ship className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>For International Buyers &amp; Importers</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold">
                  Source Reliable Indian Products for Your Market
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-slate-300 max-w-xl">
                  Submit your product specifications, packaging needs, and
                  destination details for a structured quotation. No account
                  required.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <EnquiryTriggerButton
                  label="Quick Quotation Drawer"
                  className="inline-flex items-center justify-center min-h-[44px] rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1B2B] hover:bg-slate-100 transition-colors"
                />
                <Link
                  href="/request-quote"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] rounded-md border border-white/25 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  <span>Full RFQ Form</span>
                </Link>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-10 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-700">
                  <Building2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>For Indian Manufacturers &amp; Wholesalers</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B1B2B]">
                  Partner With GRANDMERIC EXIM for Export Reach
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-slate-600 max-w-xl">
                  Register your manufacturing capabilities and product
                  catalogue to connect with our international buyer pipeline.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/become-supplier"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] rounded-md bg-[#0B1B2B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#152c44] transition-colors"
                >
                  <span>Become Our Supplier</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/directory"
                  className="inline-flex items-center justify-center min-h-[44px] rounded-md border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  <span>Business Directory</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
