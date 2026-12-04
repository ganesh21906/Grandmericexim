"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { UserPlus } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    companyName: "",
    country: "",
    phone: "",
    businessRole: "IMPORTER",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Registration failed.");
      } else {
        router.push("/account");
        router.refresh();
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#F8F9FB] py-14 px-4">
      <div className="mx-auto max-w-lg rounded-xl border border-slate-200 bg-white p-8 shadow-sm space-y-6">
        <div className="text-center space-y-2">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-md bg-[#0B1B2B] text-white">
            <UserPlus className="h-5 w-5" />
          </div>
          <h1 className="font-serif text-2xl font-semibold text-[#0B1B2B]">
            Create a Free Trade Account
          </h1>
          <p className="text-xs text-slate-500">
            Free forever for basic access: save products, bookmark business
            profiles, and track your buyer enquiries.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                Full Name *
              </label>
              <input
                required
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B1B2B] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                Business Role
              </label>
              <select
                value={form.businessRole}
                onChange={(e) =>
                  setForm({ ...form, businessRole: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:border-[#0B1B2B] focus:outline-none"
              >
                <option value="IMPORTER">International Buyer / Importer</option>
                <option value="MANUFACTURER">Indian Manufacturer</option>
                <option value="SUPPLIER">Supplier / Wholesaler</option>
                <option value="DISTRIBUTOR">Distributor</option>
                <option value="PARTNER">Trade / Logistics Partner</option>
              </select>
            </div>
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
              Password (min 8 characters) *
            </label>
            <input
              required
              minLength={8}
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B1B2B] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                Company Name
              </label>
              <input
                type="text"
                value={form.companyName}
                onChange={(e) =>
                  setForm({ ...form, companyName: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B1B2B] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                Country
              </label>
              <input
                type="text"
                value={form.country}
                onChange={(e) => setForm({ ...form, country: e.target.value })}
                className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B1B2B] focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md bg-[#0B1B2B] py-2.5 text-sm font-semibold text-white hover:bg-[#152c44] disabled:opacity-60 transition-colors"
          >
            {loading ? "Creating account..." : "Create Free Account"}
          </button>
        </form>

        <p className="text-center text-xs text-slate-600">
          Already registered?{" "}
          <Link href="/login" className="font-semibold text-[#0B1B2B] underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
