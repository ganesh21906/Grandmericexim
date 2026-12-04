import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy",
};

export default function CookiePolicyPage() {
  return (
    <div className="bg-[#F8F9FB] py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 rounded-xl border border-slate-200 bg-white p-8 sm:p-10 space-y-6">
        <h1 className="font-serif text-3xl font-semibold text-[#0B1B2B]">
          Cookie Policy
        </h1>
        <p className="text-xs text-slate-500">Last updated: December 2026</p>
        <div className="space-y-4 text-sm leading-relaxed text-slate-600">
          <p>
            GRANDMERIC EXIM uses strictly necessary HTTP-only session cookies to
            authenticate registered users and administrators securely.
          </p>
          <p>
            We also store your cookie consent preference locally in your browser.
            Where analytics are enabled, they are used solely to understand
            aggregate site performance and improve international trade
            navigation.
          </p>
        </div>
      </div>
    </div>
  );
}
