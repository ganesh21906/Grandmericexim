import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, MapPin, Package, ShieldCheck } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { safeJsonParse } from "@/lib/utils";
import { getCurrentUser } from "@/lib/auth";
import { SaveButton } from "@/components/SaveButton";
import { EnquiryTriggerButton } from "@/components/EnquiryTriggerButton";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await prisma.product.findUnique({
    where: { slug },
    include: { category: true },
  });
  if (!product) return { title: "Product Not Found" };

  return {
    title: product.seoTitle || product.name,
    description: product.seoDescription || product.shortSummary,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [product, user] = await Promise.all([
    prisma.product.findUnique({
      where: { slug, isPublished: true },
      include: { category: true },
    }),
    getCurrentUser(),
  ]);

  if (!product) {
    notFound();
  }

  await prisma.product
    .update({
      where: { id: product.id },
      data: { viewCount: { increment: 1 } },
    })
    .catch(() => {});

  const isSaved = user
    ? !!(await prisma.savedProduct.findUnique({
        where: { userId_productId: { userId: user.id, productId: product.id } },
      }))
    : false;

  const images = safeJsonParse<string[]>(product.images, [
    "/images/safety-matches-wooden.jpg",
  ]);
  const specs = safeJsonParse<Array<{ label: string; value: string }>>(
    product.specifications,
    []
  );
  const variations = safeJsonParse<string[]>(product.variations, []);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    category: product.category.name,
    image: images[0],
    brand: {
      "@type": "Organization",
      name: "GRANDMERIC EXIM",
    },
    countryOfOrigin: {
      "@type": "Country",
      name: "India",
    },
  };

  return (
    <div className="bg-[#F8F9FB] py-10 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <div className="corporate-container">
        <Link
          href="/products"
          className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-medium text-slate-600 hover:text-[#0B1B2B] mb-6"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Product Catalogue</span>
        </Link>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Images */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative overflow-hidden rounded-lg border border-slate-200 bg-white aspect-[4/3] w-full">
              <Image
                src={images[0] || "/images/safety-matches-wooden.jpg"}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            {images.length > 1 && (
              <div className="grid grid-cols-3 gap-3">
                {images.slice(1).map((img, i) => (
                  <div
                    key={i}
                    className="relative overflow-hidden rounded-md border border-slate-200 bg-white aspect-[4/3]"
                  >
                    <Image
                      src={img}
                      alt={`${product.name} view ${i + 2}`}
                      fill
                      sizes="(max-width: 1024px) 33vw, 16vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="rounded bg-amber-50 px-2.5 py-1 font-semibold text-amber-800 border border-amber-200">
                  {product.category.name}
                </span>
                <span className="inline-flex items-center gap-1 text-slate-600">
                  <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  Origin: {product.origin}
                </span>
              </div>

              <h1 className="mt-3 font-serif fluid-h1 font-semibold text-[#0B1B2B]">
                {product.name}
              </h1>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600">
                {product.description}
              </p>
            </div>

            {/* MOQ, HSN & Merchant Positioning */}
            <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <span className="font-semibold text-slate-700">
                  Minimum Order Quantity (MOQ)
                </span>
                <span className="font-medium text-[#0B1B2B]">
                  {product.moq || "Available on request"}
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm border-t border-slate-100 pt-2.5">
                <span className="font-semibold text-slate-700">
                  HSN Code
                </span>
                <span className="font-medium text-[#0B1B2B]">
                  {product.hsnCode || "Available on request"}
                </span>
              </div>
              <div className="flex items-start gap-2 text-xs text-slate-500 border-t border-slate-100 pt-3">
                <ShieldCheck className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Coordinated by GRANDMERIC EXIM LLP (Merchant Exporter) with
                  established manufacturing partners in {product.origin}.
                  Pricing and lead times are quoted per enquiry.
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <EnquiryTriggerButton
                productName={product.name}
                productOrigin={product.origin}
                label="Request Quotation"
                className="inline-flex items-center justify-center min-h-[44px] rounded-md bg-[#0B1B2B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#152c44] transition-colors"
              />
              <Link
                href={`/request-quote?product=${encodeURIComponent(product.name)}`}
                className="inline-flex items-center justify-center min-h-[44px] rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Full RFQ Form
              </Link>
              <SaveButton
                type="product"
                targetId={product.id}
                initialSaved={isSaved}
                isAuthenticated={!!user}
              />
            </div>

            {/* Available Variations */}
            {variations.length > 0 && (
              <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-3">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-700">
                  Available Variations
                </h2>
                <ul className="space-y-2">
                  {variations.map((v, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="h-4 w-4 text-teal-700 shrink-0" aria-hidden="true" />
                      <span>{v}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Packaging Information */}
            <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-2">
              <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-700">
                <Package className="h-4 w-4 text-amber-700" aria-hidden="true" />
                <h2>Export Packaging Information</h2>
              </div>
              <p className="text-sm leading-relaxed text-slate-600">
                {product.packagingInfo}
              </p>
            </div>
          </div>
        </div>

        {/* Specifications Table */}
        {specs.length > 0 && (
          <div className="mt-12 rounded-lg border border-slate-200 bg-white overflow-hidden">
            <div className="border-b border-slate-200 px-6 py-4">
              <h2 className="text-base font-semibold text-[#0B1B2B]">
                Technical &amp; Export Specifications
              </h2>
            </div>
            <div className="divide-y divide-slate-100">
              {specs.map((spec, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 sm:grid-cols-3 px-6 py-3.5 text-sm"
                >
                  <div className="font-medium text-slate-700">{spec.label}</div>
                  <div className="sm:col-span-2 text-slate-600 mt-0.5 sm:mt-0">
                    {spec.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
