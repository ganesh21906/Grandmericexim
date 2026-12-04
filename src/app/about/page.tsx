import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Handshake, Layers, Shield, Target } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { OurTeamSection } from "@/components/OurTeamSection";
import { FALLBACK_TEAM_MEMBERS } from "@/lib/fallback-data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about GRANDMERIC EXIM LLP, an India-based merchant exporter and international sourcing enterprise in Kovilpatti, Tamil Nadu.",
};

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const [settings, teamMembers] = await Promise.all([
    prisma.siteSettings
      .findUnique({
        where: { id: "default" },
      })
      .catch(() => null),
    prisma.teamMember
      .findMany({
        where: { isPublished: true },
        orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      })
      .catch(() => FALLBACK_TEAM_MEMBERS),
  ]);

  return (
    <div className="bg-[#F8F9FB]">
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-white">
        <div className="corporate-container py-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
            About GRANDMERIC EXIM
          </p>
          <h1 className="mt-2 font-serif fluid-h1 font-semibold text-[#0B1B2B] max-w-3xl">
            An Emerging Indian Merchant Exporter Built on Transparency &amp; Coordination
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed">
            {settings?.aboutIntro ||
              "GRANDMERIC EXIM is an India-based international trading and export enterprise focused on connecting quality Indian products with global markets."}
          </p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16">
        <div className="corporate-container grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-white p-8 space-y-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-slate-100 text-[#0B1B2B]">
              <Compass className="h-5 w-5" />
            </div>
            <h2 className="font-serif text-2xl font-semibold text-[#0B1B2B]">
              Our Vision
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              To establish GRANDMERIC EXIM as a recognized, dependable
              international trading brand representing quality Indian
              manufactured goods across Africa, the Middle East, Europe,
              Southeast Asia, and global import markets.
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-8 space-y-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-slate-100 text-[#0B1B2B]">
              <Target className="h-5 w-5" />
            </div>
            <h2 className="font-serif text-2xl font-semibold text-[#0B1B2B]">
              Our Mission
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              To bridge Indian manufacturers, wholesalers, and international
              buyers through structured sourcing, clear specification
              alignment, transparent communication, and ethical cross-border
              trade practices.
            </p>
          </div>
        </div>
      </section>

      {/* Business Model & Positioning */}
      <section className="border-y border-slate-200 bg-white py-16">
        <div className="corporate-container grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
              Business Model
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#0B1B2B]">
              Merchant Exporter &amp; Sourcing Partner
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              Clarity of role is essential in international trade. GRANDMERIC
              EXIM operates as a <strong>merchant exporter</strong>—we do not
              present ourselves as a manufacturer of products produced by
              partner factories.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="rounded-lg border border-slate-200 p-6 space-y-2">
              <Shield className="h-5 w-5 text-amber-700" />
              <h3 className="font-semibold text-[#0B1B2B]">
                Clear Partner Distinction
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We clearly distinguish between GRANDMERIC EXIM, our product
                manufacturers, and our regional sourcing partners so buyers
                always know who produces and who coordinates.
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 p-6 space-y-2">
              <Handshake className="h-5 w-5 text-amber-700" />
              <h3 className="font-semibold text-[#0B1B2B]">
                Relationship Commitment
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We prioritize long-term supplier and buyer relationships built
                on accurate documentation, realistic timelines, and honest
                commercial terms.
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 p-6 space-y-2 sm:col-span-2">
              <Layers className="h-5 w-5 text-amber-700" />
              <h3 className="font-semibold text-[#0B1B2B]">
                Initial Focus &amp; Future Multi-Category Expansion
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Our initial commercial focus is sourcing safety matches from
                established manufacturers in Kovilpatti, Tamil Nadu, and
                developing export corridors such as Nigeria. Over time, our
                platform and sourcing network are structured to expand into
                additional Indian product categories as verified supplier
                partnerships mature.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <OurTeamSection members={teamMembers} />

      {/* CTA */}
      <section className="py-14">
        <div className="corporate-container">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 rounded-xl border border-slate-200 bg-white p-8">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#0B1B2B]">
              Work With GRANDMERIC EXIM
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Explore our current product catalogue or connect with our sourcing
              team.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] rounded-md bg-[#0B1B2B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#152c44]"
            >
              <span>Explore Products</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/become-supplier"
              className="inline-flex items-center justify-center min-h-[44px] rounded-md border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Become a Supplier
            </Link>
          </div>
          </div>
        </div>
      </section>
    </div>
  );
}
