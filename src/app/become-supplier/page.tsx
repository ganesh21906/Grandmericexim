"use client";

import { useState } from "react";
import { CheckCircle2, Upload, Building2 } from "lucide-react";

export default function BecomeSupplierPage() {
  const [form, setForm] = useState({
    businessName: "",
    contactPerson: "",
    email: "",
    phone: "",
    country: "India",
    location: "",
    productCategory: "Safety Matches",
    productsSupplied: "",
    businessType: "MANUFACTURER",
    productionCapacity: "",
    website: "",
    catalogueUrl: "",
    businessIntroduction: "",
    additionalInfo: "",
    honeypot: "",
  });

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
      fd.append("scope", "suppliers");
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to upload catalogue.");
      } else {
        setForm((prev) => ({ ...prev, catalogueUrl: data.url }));
      }
    } catch {
      setError("File upload failed.");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/enquiries/supplier", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit supplier registration.");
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
      <div className="bg-[#F8F9FB] py-16 px-4">
        <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-8 sm:p-10 text-center space-y-4">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-teal-50 text-teal-700">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B1B2B]">
            Supplier Registration Received
          </h1>
          <p className="text-sm text-slate-600">
            Thank you for registering <strong>{form.businessName}</strong> with
            GRANDMERIC EXIM. An acknowledgement has been sent to{" "}
            <strong>{form.email}</strong>.
          </p>
          <div className="rounded-lg bg-slate-50 border border-slate-200 py-4 px-6 inline-block">
            <div className="text-xs uppercase tracking-wider text-slate-500">
              Supplier Reference ID
            </div>
            <div className="mt-1 text-xl font-bold tracking-wide text-[#0B1B2B]">
              {referenceId}
            </div>
          </div>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Your application is currently <strong>Pending Review</strong>. Our
            sourcing team will evaluate your capabilities and contact you
            regarding export coordination opportunities.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F8F9FB] py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
            <Building2 className="h-4 w-4" />
            <span>Supplier Onboarding</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B1B2B]">
            Become Our Supplier Partner
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
            We partner with established Indian manufacturers, wholesalers, and
            export-ready suppliers across Tamil Nadu and India. Submit your
            business capabilities below to join our sourcing network.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6 shadow-sm"
        >
          {error && (
            <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          {/* Honeypot */}
          <input
            type="text"
            name="website_hp"
            value={form.honeypot}
            onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                Business Name *
              </label>
              <input
                required
                type="text"
                value={form.businessName}
                onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B1B2B] focus:outline-none"
                placeholder="e.g., Kovilpatti Match Industries"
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
                Phone Number (with country code) *
              </label>
              <input
                required
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 98765 43210"
                className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B1B2B] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                Country *
              </label>
              <input
                required
                type="text"
                value={form.country}
                onChange={(e) => setForm({ ...form, country: e.target.value })}
                className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B1B2B] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                City / State Location *
              </label>
              <input
                required
                type="text"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                placeholder="e.g., Kovilpatti, Tamil Nadu"
                className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B1B2B] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                Business Type *
              </label>
              <select
                value={form.businessType}
                onChange={(e) => setForm({ ...form, businessType: e.target.value })}
                className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:border-[#0B1B2B] focus:outline-none"
              >
                <option value="MANUFACTURER">Manufacturer</option>
                <option value="WHOLESALER">Wholesaler</option>
                <option value="TRADER">Trading Company</option>
                <option value="EXPORTER">Exporter</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                Product Category *
              </label>
              <input
                required
                type="text"
                value={form.productCategory}
                onChange={(e) =>
                  setForm({ ...form, productCategory: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B1B2B] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                Products Manufactured or Supplied *
              </label>
              <input
                required
                type="text"
                value={form.productsSupplied}
                onChange={(e) =>
                  setForm({ ...form, productsSupplied: e.target.value })
                }
                placeholder="e.g., Wooden safety matches, waxed cardboard matches, custom printed matchboxes"
                className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B1B2B] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                Production Capacity (if applicable)
              </label>
              <input
                type="text"
                value={form.productionCapacity}
                onChange={(e) =>
                  setForm({ ...form, productionCapacity: e.target.value })
                }
                placeholder="e.g., 5 containers / month"
                className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B1B2B] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                Company Website (optional)
              </label>
              <input
                type="text"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
                placeholder="https://..."
                className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B1B2B] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                Product Catalogue Upload (PDF / Images / DOC, max 5MB)
              </label>
              <label className="flex cursor-pointer items-center gap-3 rounded-md border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-600 hover:bg-slate-100">
                <Upload className="h-4 w-4 text-slate-500" />
                <span>
                  {uploading
                    ? "Uploading..."
                    : form.catalogueUrl
                      ? `Uploaded: ${form.catalogueUrl.split("/").pop()}`
                      : "Click to upload product catalogue"}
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
                Business Introduction *
              </label>
              <textarea
                required
                rows={4}
                value={form.businessIntroduction}
                onChange={(e) =>
                  setForm({ ...form, businessIntroduction: e.target.value })
                }
                placeholder="Describe your manufacturing experience, quality processes, and export readiness..."
                className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B1B2B] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                Additional Information
              </label>
              <textarea
                rows={2}
                value={form.additionalInfo}
                onChange={(e) =>
                  setForm({ ...form, additionalInfo: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B1B2B] focus:outline-none"
              />
            </div>
          </div>

          <div className="pt-2 flex items-center justify-end">
            <button
              type="submit"
              disabled={submitting || uploading}
              className="rounded-md bg-[#0B1B2B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#152c44] disabled:opacity-60 transition-colors"
            >
              {submitting ? "Submitting Registration..." : "Submit Supplier Application"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
