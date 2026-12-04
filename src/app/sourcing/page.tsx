import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ClipboardCheck,
  Factory,
  MessageSquare,
  Package,
  SearchCheck,
  SlidersHorizontal,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Global Sourcing & Supply",
  description:
    "How GRANDMERIC EXIM coordinates product sourcing, manufacturer communication, specifications, packaging, and export enquiries from Tamil Nadu, India.",
};

const SOURCING_PILLARS = [
  {
    icon: SearchCheck,
    title: "1. Product Sourcing",
    description:
      "We identify and evaluate Indian manufacturing clusters—beginning with Kovilpatti safety match producers—to match international buyer demand with dependable supply.",
  },
  {
    icon: Factory,
    title: "2. Manufacturer Coordination",
    description:
      "We work closely with factory production teams to align production schedules, batch consistency, and sample approvals before order confirmation.",
  },
  {
    icon: MessageSquare,
    title: "3. Supplier Communication",
    description:
      "Single-point, responsive coordination between overseas importers and domestic Indian producers to eliminate language, time-zone, and specification gaps.",
  },
  {
    icon: SlidersHorizontal,
    title: "4. Product Specifications",
    description:
      "Clear documentation of splint dimensions, stick counts, moisture-resistant formulations, box board GSM, and target-market compliance requirements.",
  },
  {
    icon: Package,
    title: "5. Packaging Coordination",
    description:
      "Alignment on inner box artwork, OEM/private-label branding, shrink-wrapping, and 5-ply export master cartons suited for ocean freight.",
  },
  {
    icon: ClipboardCheck,
    title: "6. Export Enquiry Management",
    description:
      "Structured RFQ intake with unique reference tracking, transparent commercial follow-up, and documented communication from enquiry to quotation.",
  },
];

export default function SourcingPage() {
  return (
    <div className="bg-[#F8F9FB]">
      <section className="border-b border-slate-200 bg-white">
        <div className="corporate-container py-14 grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
              Global Sourcing &amp; Supply
            </p>
            <h1 className="font-serif fluid-h1 font-semibold text-[#0B1B2B]">
              Structured Sourcing from Indian Manufacturing Clusters
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              GRANDMERIC EXIM serves as your on-ground merchant-exporting and
              coordination partner in Tamil Nadu, India—bridging factory-floor
              capabilities with international buyer requirements.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/request-quote"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] rounded-md bg-[#0B1B2B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#152c44]"
              >
                <span>Submit Sourcing Requirement</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/become-supplier"
                className="inline-flex items-center justify-center min-h-[44px] rounded-md border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Register as a Manufacturer
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-lg border border-slate-200 shadow-sm aspect-[16/10] w-full bg-slate-100">
              <Image
                src="/images/sourcing-facility.jpg"
                alt="Export packaging and palletized cargo inspection in India"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="corporate-container">
          <div className="max-w-2xl mb-10">
            <h2 className="font-serif fluid-h2 font-semibold text-[#0B1B2B]">
              End-to-End Sourcing Coordination
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Every international trade enquiry follows a disciplined six-stage
              coordination workflow.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SOURCING_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-lg border border-slate-200 bg-white p-6 space-y-3"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-slate-100 text-[#0B1B2B]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-semibold text-[#0B1B2B]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
