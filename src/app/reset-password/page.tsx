"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

function ResetPasswordInner() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Reset failed.");
      } else {
        setMessage(data.message);
      }
    } catch {
      setError("Network error.");
    } finally {
      setLoading(false);
    }
  };

  if (!token) {
    return (
      <div className="text-sm text-red-700">
        Missing reset token. Please request a new password reset link.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {message && (
        <div className="rounded-md border border-teal-200 bg-teal-50 px-3.5 py-2.5 text-sm text-teal-800">
          {message}{" "}
          <Link href="/login" className="font-semibold underline">
            Sign in now
          </Link>
        </div>
      )}
      {error && (
        <div className="rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
          {error}
        </div>
      )}
      <input
        required
        minLength={8}
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="New password (min 8 characters)"
        className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B1B2B] focus:outline-none"
      />
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-md bg-[#0B1B2B] py-2.5 text-sm font-semibold text-white hover:bg-[#152c44] disabled:opacity-60"
      >
        {loading ? "Updating..." : "Update Password"}
      </button>
    </form>
  );
}

export default function ResetPasswordPage() {
  return (
    <div className="bg-[#F8F9FB] py-16 px-4">
      <div className="mx-auto max-w-md rounded-xl border border-slate-200 bg-white p-8 shadow-sm space-y-5">
        <h1 className="font-serif text-2xl font-semibold text-[#0B1B2B]">
          Set New Password
        </h1>
        <Suspense fallback={<div className="text-sm text-slate-500">Loading...</div>}>
          <ResetPasswordInner />
        </Suspense>
      </div>
    </div>
  );
}
