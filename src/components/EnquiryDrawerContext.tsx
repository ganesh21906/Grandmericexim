"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import Link from "next/link";
import { CheckCircle2, ExternalLink, Package, X } from "lucide-react";

interface DrawerContextInput {
  productName?: string;
  productOrigin?: string;
}

interface EnquiryDrawerContextValue {
  openDrawer: (input?: DrawerContextInput) => void;
  closeDrawer: () => void;
}

const EnquiryDrawerContext = createContext<EnquiryDrawerContextValue | null>(
  null
);

export function useEnquiryDrawer() {
  const ctx = useContext(EnquiryDrawerContext);
  if (!ctx) {
    throw new Error(
      "useEnquiryDrawer must be used inside EnquiryDrawerProvider"
    );
  }
  return ctx;
}

const INITIAL_FORM = {
  buyerName: "",
  country: "",
  contactPerson: "",
  email: "",
  phone: "",
  productRequired: "",
  specifications: "",
  estimatedQuantity: "",
  destinationCountry: "",
  packagingRequirements: "",
  additionalNotes: "",
  honeypot: "",
};

export function EnquiryDrawerProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [productOrigin, setProductOrigin] = useState<string | undefined>();
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [referenceId, setReferenceId] = useState("");

  const closeDrawer = useCallback(() => {
    setIsOpen(false);
  }, []);

  const openDrawer = useCallback((input?: DrawerContextInput) => {
    setError("");
    setReferenceId("");
    setProductOrigin(input?.productOrigin);
    setForm((prev) => ({
      ...INITIAL_FORM,
      buyerName: prev.buyerName,
      country: prev.country,
      contactPerson: prev.contactPerson,
      email: prev.email,
      phone: prev.phone,
      productRequired: input?.productName || "",
    }));
    setIsOpen(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeDrawer]);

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
        setError(data.error || "Unable to submit enquiry.");
      } else {
        setReferenceId(data.referenceId);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <EnquiryDrawerContext.Provider value={{ openDrawer, closeDrawer }}>
      {children}

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-[2px]"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeDrawer();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-drawer-title"
            className="relative flex h-full w-full max-w-xl flex-col bg-white shadow-2xl border-l border-slate-200"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-[#0B1B2B] px-6 py-5 text-white">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-300">
                  Direct Export RFQ
                </p>
                <h2
                  id="enquiry-drawer-title"
                  className="mt-1 font-serif text-xl font-semibold"
                >
                  Request a Quotation
                </h2>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close enquiry drawer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {referenceId ? (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center space-y-4">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-teal-700" />
                  <h3 className="font-serif text-2xl font-semibold text-[#0B1B2B]">
                    Enquiry Received
                  </h3>
                  <p className="text-sm text-slate-600">
                    An acknowledgement has been sent to{" "}
                    <strong>{form.email}</strong>.
                  </p>
                  <div className="rounded-lg border border-slate-200 bg-white px-5 py-3 inline-block">
                    <div className="text-[11px] uppercase tracking-wider text-slate-500">
                      Reference Number
                    </div>
                    <div className="mt-0.5 text-lg font-bold text-[#0B1B2B]">
                      {referenceId}
                    </div>
                  </div>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={closeDrawer}
                      className="min-h-[44px] rounded-md bg-[#0B1B2B] px-5 py-2 text-sm font-semibold text-white hover:bg-[#152c44]"
                    >
                      Return to Page
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  id="slide-over-enquiry-form"
                  onSubmit={handleSubmit}
                  className="space-y-4"
                >
                  {form.productRequired && (
                    <div className="flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50/70 p-3.5 text-xs">
                      <Package className="h-4 w-4 text-amber-800 shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold text-[#0B1B2B]">
                          Selected Product: {form.productRequired}
                        </div>
                        {productOrigin && (
                          <div className="text-slate-600">
                            Origin: {productOrigin}
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {error && (
                    <div className="rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
                      {error}
                    </div>
                  )}

                  <input
                    type="text"
                    value={form.honeypot}
                    onChange={(e) =>
                      setForm({ ...form, honeypot: e.target.value })
                    }
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                      Product Required *
                    </label>
                    <input
                      required
                      type="text"
                      value={form.productRequired}
                      onChange={(e) =>
                        setForm({ ...form, productRequired: e.target.value })
                      }
                      placeholder="e.g., Wooden Safety Matches (Export Grade)"
                      className="w-full min-h-[42px] rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-[#0B1B2B] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                      Product Specifications *
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={form.specifications}
                      onChange={(e) =>
                        setForm({ ...form, specifications: e.target.value })
                      }
                      placeholder="Stick count, box dimensions, splint type, or OEM artwork..."
                      className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-[#0B1B2B] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                        Quantity *
                      </label>
                      <input
                        required
                        type="text"
                        value={form.estimatedQuantity}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            estimatedQuantity: e.target.value,
                          })
                        }
                        placeholder="e.g., 1,000 Master Cartons"
                        className="w-full min-h-[42px] rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-[#0B1B2B] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                        Destination Country &amp; Port *
                      </label>
                      <input
                        required
                        type="text"
                        value={form.destinationCountry}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            destinationCountry: e.target.value,
                          })
                        }
                        placeholder="e.g., Lagos, Nigeria"
                        className="w-full min-h-[42px] rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-[#0B1B2B] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                      Packaging Requirements
                    </label>
                    <input
                      type="text"
                      value={form.packagingRequirements}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          packagingRequirements: e.target.value,
                        })
                      }
                      placeholder="Inner packs, master carton ply, moisture liner..."
                      className="w-full min-h-[42px] rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-[#0B1B2B] focus:outline-none"
                    />
                  </div>

                  <div className="border-t border-slate-200 pt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                        Buyer / Company Name *
                      </label>
                      <input
                        required
                        type="text"
                        value={form.buyerName}
                        onChange={(e) =>
                          setForm({ ...form, buyerName: e.target.value })
                        }
                        className="w-full min-h-[42px] rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-[#0B1B2B] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                        Contact Person *
                      </label>
                      <input
                        required
                        type="text"
                        value={form.contactPerson}
                        onChange={(e) =>
                          setForm({ ...form, contactPerson: e.target.value })
                        }
                        className="w-full min-h-[42px] rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-[#0B1B2B] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                        Business Email *
                      </label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        className="w-full min-h-[42px] rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-[#0B1B2B] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                        Phone / WhatsApp *
                      </label>
                      <input
                        required
                        type="text"
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        placeholder="+234 ..."
                        className="w-full min-h-[42px] rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-[#0B1B2B] focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                        Buyer Country *
                      </label>
                      <input
                        required
                        type="text"
                        value={form.country}
                        onChange={(e) =>
                          setForm({ ...form, country: e.target.value })
                        }
                        className="w-full min-h-[42px] rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-[#0B1B2B] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                      Custom Buyer Requirements
                    </label>
                    <textarea
                      rows={2}
                      value={form.additionalNotes}
                      onChange={(e) =>
                        setForm({ ...form, additionalNotes: e.target.value })
                      }
                      className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-[#0B1B2B] focus:outline-none"
                    />
                  </div>
                </form>
              )}
            </div>

            {/* Footer */}
            {!referenceId && (
              <div className="border-t border-slate-200 bg-slate-50 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <Link
                  href={
                    form.productRequired
                      ? `/request-quote?product=${encodeURIComponent(form.productRequired)}`
                      : "/request-quote"
                  }
                  onClick={closeDrawer}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-[#0B1B2B] underline underline-offset-2"
                >
                  <span>Use full-page form with file upload</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </Link>
                <button
                  type="submit"
                  form="slide-over-enquiry-form"
                  disabled={submitting}
                  className="min-h-[44px] rounded-md bg-[#0B1B2B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#152c44] disabled:opacity-60 transition-colors"
                >
                  {submitting ? "Submitting..." : "Submit Enquiry"}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </EnquiryDrawerContext.Provider>
  );
}
