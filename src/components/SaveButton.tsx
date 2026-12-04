"use client";

import { useState } from "react";
import { Bookmark } from "lucide-react";
import { useRouter } from "next/navigation";

interface SaveButtonProps {
  type: "product" | "listing";
  targetId: string;
  initialSaved?: boolean;
  isAuthenticated?: boolean;
}

export function SaveButton({
  type,
  targetId,
  initialSaved = false,
  isAuthenticated = false,
}: SaveButtonProps) {
  const router = useRouter();
  const [saved, setSaved] = useState(initialSaved);
  const [loading, setLoading] = useState(false);

  const toggle = async () => {
    if (!isAuthenticated) {
      router.push("/login?next=" + encodeURIComponent(window.location.pathname));
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/account/saved", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, targetId }),
      });
      if (res.ok) {
        const data = await res.json();
        setSaved(data.saved);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={loading}
      className={`inline-flex items-center gap-1.5 rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors ${
        saved
          ? "border-amber-600 bg-amber-50 text-amber-800"
          : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
      }`}
    >
      <Bookmark className={`h-3.5 w-3.5 ${saved ? "fill-amber-600 text-amber-600" : ""}`} />
      <span>{saved ? "Saved" : "Save"}</span>
    </button>
  );
}
