import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#F8F9FB] py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 rounded-xl border border-slate-200 bg-white p-8 sm:p-10 space-y-6">
        <h1 className="font-serif text-3xl font-semibold text-[#0B1B2B]">
          Privacy Policy
        </h1>
        <p className="text-xs text-slate-500">Last updated: December 2026</p>
        <div className="space-y-4 text-sm leading-relaxed text-slate-600">
          <p>
            GRANDMERIC EXIM (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;) respects the privacy of
            international buyers, Indian manufacturers, suppliers, and website
            visitors. This policy explains how we collect, use, and protect
            business and contact information submitted through our platform.
          </p>
          <h2 className="text-base font-semibold text-[#0B1B2B] pt-2">
            1. Information We Collect
          </h2>
          <p>
            We collect information you voluntarily provide when submitting a
            buyer quotation request, supplier registration, contact enquiry, or
            creating a free trade account—such as your name, company name,
            business email, phone/WhatsApp number, country, product
            specifications, and uploaded catalogues or documents.
          </p>
          <h2 className="text-base font-semibold text-[#0B1B2B] pt-2">
            2. How We Use Information
          </h2>
          <p>
            Submitted data is used solely to coordinate export enquiries,
            evaluate supplier partnerships, manage your trade account, and
            communicate regarding legitimate business requests. We do not sell
            or rent personal or corporate contact data to third parties.
          </p>
          <h2 className="text-base font-semibold text-[#0B1B2B] pt-2">
            3. Data Security &amp; Retention
          </h2>
          <p>
            We apply server-side validation, encrypted password hashing,
            role-based access control, and secure session cookies to safeguard
            stored records. You may request access, correction, or deletion of
            your data by contacting our trade desk.
          </p>
        </div>
      </div>
    </div>
  );
}
