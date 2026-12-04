"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, FileText, Upload } from "lucide-react";

function RequestQuoteFormInner() {
  const searchParams = useSearchParams();
  const initialProduct = searchParams.get("product") || "";

  const [form, setForm] = useState({
    buyerName: "",
    country: "",
    contactPerson: "",
    email: "",
    phone: "",
    productRequired: initialProduct,
    specifications: "",
    estimatedQuantity: "",
    destinationCountry: "",
    packagingRequirements: "",
    additionalNotes: "",
    documentUrl: "",
    honeypot: "",
  });

  useEffect(() => {
    if (initialProduct) {
      setForm((prev) => ({ ...prev, productRequired: initialProduct }));
    }
  }, [initialProduct]);

  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [referenceId, setReferenceId] = useState("");

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("scope", "buyers");
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Document upload failed.");
      } else {
        setForm((prev) => ({ ...prev, documentUrl: data.url }));
      }
    } catch {
      setError("Document upload failed.");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/enquiries/buyer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit quotation request.");
      } else {
        setReferenceId(data.referenceId);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (referenceId) {
    return (
      <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-8 sm:p-10 text-center space-y-4">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-teal-50 text-teal-700">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B1B2B]">
          Quotation Request Received
        </h1>
        <p className="text-sm text-slate-600">
          Thank you, <strong>{form.contactPerson}</strong>. An acknowledgement
          has been sent to <strong>{form.email}</strong>.
        </p>
        <div className="rounded-lg bg-slate-50 border border-slate-200 py-4 px-6 inline-block">
          <div className="text-xs uppercase tracking-wider text-slate-500">
            RFQ Reference Number
          </div>
          <div className="mt-1 text-xl font-bold tracking-wide text-[#0B1B2B]">
            {referenceId}
          </div>
        </div>
        <p className="text-xs text-slate-500 max-w-md mx-auto">
          Our export coordination team will review your product specifications
          and destination requirements and follow up promptly.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6 shadow-sm"
    >
      {error && (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <input
        type="text"
        name="company_hp"
        value={form.honeypot}
        onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
            Buyer / Company Name *
          </label>
          <input
            required
            type="text"
            value={form.buyerName}
            onChange={(e) => setForm({ ...form, buyerName: e.target.value })}
            className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B1B2B] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
            Buyer Country *
          </label>
          <input
            required
            type="text"
            value={form.country}
            onChange={(e) => setForm({ ...form, country: e.target.value })}
            placeholder="e.g., Nigeria, UAE, Kenya, UK"
            className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B1B2B] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
            Contact Person&apos;s Name *
          </label>
          <input
            required
            type="text"
            value={form.contactPerson}
            onChange={(e) => setForm({ ...form, contactPerson: e.target.value })}
            className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B1B2B] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
            Business Email *
          </label>
          <input
            required
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B1B2B] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
            WhatsApp / Phone Number *
          </label>
          <input
            required
            type="text"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+234 ..."
            className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B1B2B] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
            Destination Country / Port *
          </label>
          <input
            required
            type="text"
            value={form.destinationCountry}
            onChange={(e) =>
              setForm({ ...form, destinationCountry: e.target.value })
            }
            placeholder="e.g., Lagos (Apapa / Tin Can), Nigeria"
            className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B1B2B] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
            Product Required *
          </label>
          <input
            required
            type="text"
            value={form.productRequired}
            onChange={(e) =>
              setForm({ ...form, productRequired: e.target.value })
            }
            placeholder="e.g., Wooden Safety Matches (50 sticks)"
            className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B1B2B] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
            Estimated Quantity *
          </label>
          <input
            required
            type="text"
            value={form.estimatedQuantity}
            onChange={(e) =>
              setForm({ ...form, estimatedQuantity: e.target.value })
            }
            placeholder="e.g., 1 x 20ft FCL / 2,000 Master Cartons"
            className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B1B2B] focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
            Required Specifications *
          </label>
          <textarea
            required
            rows={3}
            value={form.specifications}
            onChange={(e) =>
              setForm({ ...form, specifications: e.target.value })
            }
            placeholder="Splint type, stick count, box dimensions, printing/OEM artwork needs..."
            className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B1B2B] focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
            Packaging Requirements
          </label>
          <input
            type="text"
            value={form.packagingRequirements}
            onChange={(e) =>
              setForm({ ...form, packagingRequirements: e.target.value })
            }
            placeholder="e.g., 10 boxes/pack, 100 packs/master carton, moisture-barrier liner"
            className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B1B2B] focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
            Optional Document / Artwork Upload (PDF, Image, DOC, max 5MB)
          </label>
          <label className="flex cursor-pointer items-center gap-3 rounded-md border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-600 hover:bg-slate-100">
            <Upload className="h-4 w-4 text-slate-500" />
            <span>
              {uploading
                ? "Uploading..."
                : form.documentUrl
                  ? `Attached: ${form.documentUrl.split("/").pop()}`
                  : "Click to attach specification sheet or sample artwork"}
            </span>
            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png,.webp,.doc,.docx"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
            Additional Requirements
          </label>
          <textarea
            rows={2}
            value={form.additionalNotes}
            onChange={(e) =>
              setForm({ ...form, additionalNotes: e.target.value })
            }
            className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B1B2B] focus:outline-none"
          />
        </div>
      </div>

      <div className="pt-2 flex items-center justify-between gap-4">
        <p className="text-xs text-slate-500">
          No account required to submit a quotation request.
        </p>
        <button
          type="submit"
          disabled={submitting || uploading}
          className="rounded-md bg-[#0B1B2B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#152c44] disabled:opacity-60 transition-colors"
        >
          {submitting ? "Submitting RFQ..." : "Submit Quotation Request"}
        </button>
      </div>
    </form>
  );
}

export default function RequestQuotePage() {
  return (
    <div className="bg-[#F8F9FB] py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
            <FileText className="h-4 w-4" />
            <span>International Buyer Enquiry</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B1B2B]">
            Become Our Buyer / Request a Quotation
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
            Share your product specifications, estimated volume, and destination
            country. GRANDMERIC EXIM will coordinate with our Indian
            manufacturing partners and respond with a structured quotation.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-sm text-slate-500">
              Loading quotation form...
            </div>
          }
        >
          <RequestQuoteFormInner />
        </Suspense>
      </div>
    </div>
  );
}
