import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions",
};

export default function TermsPage() {
  return (
    <div className="bg-[#F8F9FB] py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 rounded-xl border border-slate-200 bg-white p-8 sm:p-10 space-y-6">
        <h1 className="font-serif text-3xl font-semibold text-[#0B1B2B]">
          Terms and Conditions
        </h1>
        <p className="text-xs text-slate-500">Last updated: December 2026</p>
        <div className="space-y-4 text-sm leading-relaxed text-slate-600">
          <p>
            By accessing or using the GRANDMERIC EXIM website and B2B discovery
            platform, you agree to be bound by these Terms and Conditions.
          </p>
          <h2 className="text-base font-semibold text-[#0B1B2B] pt-2">
            1. Merchant Exporter Role
          </h2>
          <p>
            GRANDMERIC EXIM operates as a merchant exporter and international
            sourcing coordinator based in Tamil Nadu, India. Product listings
            and enquiries are subject to written commercial confirmation,
            manufacturer availability, and mutually agreed trade terms.
          </p>
          <h2 className="text-base font-semibold text-[#0B1B2B] pt-2">
            2. Quotations &amp; Enquiries
          </h2>
          <p>
            Information displayed in our product catalogue is for general B2B
            reference only and does not constitute a binding offer, guaranteed
            stock availability, or fixed pricing. Formal quotations are issued
            separately upon review of buyer specifications.
          </p>
          <h2 className="text-base font-semibold text-[#0B1B2B] pt-2">
            3. Business Directory &amp; Accounts
          </h2>
          <p>
            Users must provide accurate, lawful business information. We reserve
            the right to restrict or suspend accounts or directory listings that
            submit misleading, unauthorized, or spam content.
          </p>
        </div>
      </div>
    </div>
  );
}
