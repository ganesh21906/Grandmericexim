"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bookmark, FileText, LogOut, Settings, ShieldCheck } from "lucide-react";

interface AccountPortalProps {
  user: {
    id: string;
    name: string;
    email: string;
    companyName: string | null;
    country: string | null;
    phone: string | null;
    businessRole: string | null;
    contactPreferences: string | null;
    membershipPlan: { name: string; code: string } | null;
  };
  savedProducts: Array<{
    id: string;
    product: { id: string; name: string; slug: string; origin: string };
  }>;
  savedListings: Array<{
    id: string;
    listing: {
      id: string;
      companyName: string;
      slug: string;
      country: string;
      location: string;
    };
  }>;
  enquiries: Array<{
    id: string;
    referenceId: string;
    productRequired: string;
    estimatedQuantity: string;
    destinationCountry: string;
    status: string;
    createdAt: string;
  }>;
}

export function AccountPortalClient({
  user,
  savedProducts,
  savedListings,
  enquiries,
}: AccountPortalProps) {
  const router = useRouter();
  const initialPrefs = (() => {
    try {
      return user.contactPreferences
        ? JSON.parse(user.contactPreferences)
        : { emailUpdates: true, whatsappUpdates: false, enquiryAlerts: true };
    } catch {
      return { emailUpdates: true, whatsappUpdates: false, enquiryAlerts: true };
    }
  })();

  const [profile, setProfile] = useState({
    name: user.name,
    companyName: user.companyName || "",
    country: user.country || "",
    phone: user.phone || "",
    businessRole: user.businessRole || "IMPORTER",
  });
  const [prefs, setPrefs] = useState(initialPrefs);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  const saveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMsg("");
    try {
      const res = await fetch("/api/account/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...profile, contactPreferences: prefs }),
      });
      if (res.ok) {
        setMsg("Profile and contact preferences updated.");
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  };

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  };

  return (
    <div className="bg-[#F8F9FB] py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-teal-700">
              <ShieldCheck className="h-4 w-4" />
              <span>{user.membershipPlan?.name || "Free Trade Membership"}</span>
            </div>
            <h1 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#0B1B2B]">
              Welcome, {user.name}
            </h1>
            <p className="text-xs text-slate-500">{user.email}</p>
          </div>
          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Saved Items & Enquiry History */}
          <div className="lg:col-span-7 space-y-6">
            {/* Enquiry History */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-amber-700" />
                  <h2 className="text-base font-semibold text-[#0B1B2B]">
                    Your Buyer Enquiry History
                  </h2>
                </div>
                <Link
                  href="/request-quote"
                  className="text-xs font-semibold text-[#0B1B2B] underline"
                >
                  + New RFQ
                </Link>
              </div>
              {enquiries.length === 0 ? (
                <p className="text-sm text-slate-500">
                  No buyer enquiries linked to this account yet.
                </p>
              ) : (
                <div className="divide-y divide-slate-100">
                  {enquiries.map((eq) => (
                    <div
                      key={eq.id}
                      className="py-3 flex items-center justify-between gap-4 text-sm"
                    >
                      <div>
                        <div className="font-semibold text-[#0B1B2B]">
                          {eq.productRequired}
                        </div>
                        <div className="text-xs text-slate-500">
                          {eq.referenceId} &bull; {eq.estimatedQuantity} &bull;{" "}
                          {eq.destinationCountry}
                        </div>
                      </div>
                      <span className="rounded bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                        {eq.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Saved Products */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
              <div className="flex items-center gap-2">
                <Bookmark className="h-4 w-4 text-amber-700" />
                <h2 className="text-base font-semibold text-[#0B1B2B]">
                  Saved Products ({savedProducts.length})
                </h2>
              </div>
              {savedProducts.length === 0 ? (
                <p className="text-sm text-slate-500">
                  No saved products yet. Browse the{" "}
                  <Link href="/products" className="underline text-[#0B1B2B]">
                    Product Catalogue
                  </Link>
                  .
                </p>
              ) : (
                <div className="divide-y divide-slate-100">
                  {savedProducts.map((sp) => (
                    <div key={sp.id} className="py-2.5 flex justify-between text-sm">
                      <Link
                        href={`/products/${sp.product.slug}`}
                        className="font-medium text-[#0B1B2B] hover:underline"
                      >
                        {sp.product.name}
                      </Link>
                      <span className="text-xs text-slate-500">
                        {sp.product.origin}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Saved Business Profiles */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
              <div className="flex items-center gap-2">
                <Bookmark className="h-4 w-4 text-amber-700" />
                <h2 className="text-base font-semibold text-[#0B1B2B]">
                  Saved Business Profiles ({savedListings.length})
                </h2>
              </div>
              {savedListings.length === 0 ? (
                <p className="text-sm text-slate-500">
                  No saved businesses yet. Explore the{" "}
                  <Link href="/directory" className="underline text-[#0B1B2B]">
                    Global Business Directory
                  </Link>
                  .
                </p>
              ) : (
                <div className="divide-y divide-slate-100">
                  {savedListings.map((sl) => (
                    <div key={sl.id} className="py-2.5 flex justify-between text-sm">
                      <Link
                        href={`/directory/${sl.listing.slug}`}
                        className="font-medium text-[#0B1B2B] hover:underline"
                      >
                        {sl.listing.companyName}
                      </Link>
                      <span className="text-xs text-slate-500">
                        {sl.listing.location}, {sl.listing.country}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right: Profile & Contact Preferences */}
          <div className="lg:col-span-5">
            <form
              onSubmit={saveProfile}
              className="rounded-xl border border-slate-200 bg-white p-6 space-y-4"
            >
              <div className="flex items-center gap-2">
                <Settings className="h-4 w-4 text-amber-700" />
                <h2 className="text-base font-semibold text-[#0B1B2B]">
                  Profile &amp; Contact Preferences
                </h2>
              </div>

              {msg && (
                <div className="rounded-md bg-teal-50 border border-teal-200 px-3 py-2 text-xs text-teal-800">
                  {msg}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={profile.name}
                  onChange={(e) =>
                    setProfile({ ...profile, name: e.target.value })
                  }
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                  Company Name
                </label>
                <input
                  type="text"
                  value={profile.companyName}
                  onChange={(e) =>
                    setProfile({ ...profile, companyName: e.target.value })
                  }
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                    Country
                  </label>
                  <input
                    type="text"
                    value={profile.country}
                    onChange={(e) =>
                      setProfile({ ...profile, country: e.target.value })
                    }
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                    Phone / WhatsApp
                  </label>
                  <input
                    type="text"
                    value={profile.phone}
                    onChange={(e) =>
                      setProfile({ ...profile, phone: e.target.value })
                    }
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 space-y-2">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Communication Preferences
                </div>
                <label className="flex items-center gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={!!prefs.enquiryAlerts}
                    onChange={(e) =>
                      setPrefs({ ...prefs, enquiryAlerts: e.target.checked })
                    }
                  />
                  <span>Email notifications on enquiry updates</span>
                </label>
                <label className="flex items-center gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={!!prefs.emailUpdates}
                    onChange={(e) =>
                      setPrefs({ ...prefs, emailUpdates: e.target.checked })
                    }
                  />
                  <span>New Indian product category announcements</span>
                </label>
                <label className="flex items-center gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={!!prefs.whatsappUpdates}
                    onChange={(e) =>
                      setPrefs({ ...prefs, whatsappUpdates: e.target.checked })
                    }
                  />
                  <span>Allow WhatsApp trade coordination</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="w-full rounded-md bg-[#0B1B2B] py-2.5 text-sm font-semibold text-white hover:bg-[#152c44] disabled:opacity-60"
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
