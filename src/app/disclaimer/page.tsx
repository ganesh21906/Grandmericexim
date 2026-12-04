import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disclaimer",
};

export default function DisclaimerPage() {
  return (
    <div className="bg-[#F8F9FB] py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 rounded-xl border border-slate-200 bg-white p-8 sm:p-10 space-y-6">
        <h1 className="font-serif text-3xl font-semibold text-[#0B1B2B]">
          Business &amp; Trade Disclaimer
        </h1>
        <div className="space-y-4 text-sm leading-relaxed text-slate-600">
          <p>
            GRANDMERIC EXIM operates as an independent merchant exporter and
            sourcing enterprise. Unless explicitly stated otherwise, products
            featured on this website are manufactured by independent third-party
            Indian manufacturers coordinated by GRANDMERIC EXIM.
          </p>
          <p>
            Listings in the Global Business Directory represent curated business
            profiles and trade clusters. Only listings explicitly marked as
            verified have undergone administrative verification. Visitors are
            advised to conduct standard commercial due diligence prior to
            entering into binding cross-border contracts.
          </p>
        </div>
      </div>
    </div>
  );
}
