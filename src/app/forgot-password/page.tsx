"use client";

import { useState } from "react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to send reset email.");
      } else {
        setMessage(data.message);
      }
    } catch {
      setError("Network error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#F8F9FB] py-16 px-4">
      <div className="mx-auto max-w-md rounded-xl border border-slate-200 bg-white p-8 shadow-sm space-y-5">
        <h1 className="font-serif text-2xl font-semibold text-[#0B1B2B]">
          Password Recovery
        </h1>
        <p className="text-xs text-slate-600">
          Enter your registered email address and we will send password reset
          instructions.
        </p>

        {message && (
          <div className="rounded-md border border-teal-200 bg-teal-50 px-3.5 py-2.5 text-sm text-teal-800">
            {message}
          </div>
        )}
        {error && (
          <div className="rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B1B2B] focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md bg-[#0B1B2B] py-2.5 text-sm font-semibold text-white hover:bg-[#152c44] disabled:opacity-60"
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        <div className="text-center">
          <Link href="/login" className="text-xs font-medium text-[#0B1B2B] underline">
            Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
