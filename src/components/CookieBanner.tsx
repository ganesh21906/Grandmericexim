"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = window.localStorage.getItem("grandmeric_cookie_consent");
    if (!consent) {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const accept = (choice: "essential" | "all") => {
    window.localStorage.setItem("grandmeric_cookie_consent", choice);
    setVisible(false);
  };

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-4xl rounded-lg border border-slate-200 bg-white p-4 shadow-lg sm:flex sm:items-center sm:justify-between sm:gap-6">
      <p className="text-xs leading-relaxed text-slate-600">
        We use essential cookies to keep your session secure and remember preferences.
        Learn more in our{" "}
        <Link href="/cookie-policy" className="font-medium text-[#0B1B2B] underline">
          Cookie Policy
        </Link>{" "}
        and{" "}
        <Link href="/privacy-policy" className="font-medium text-[#0B1B2B] underline">
          Privacy Policy
        </Link>
        .
      </p>
      <div className="mt-3 flex shrink-0 items-center gap-2 sm:mt-0">
        <button
          type="button"
          onClick={() => accept("essential")}
          className="rounded-md border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
        >
          Essential Only
        </button>
        <button
          type="button"
          onClick={() => accept("all")}
          className="rounded-md bg-[#0B1B2B] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#152c44]"
        >
          Accept
        </button>
      </div>
    </div>
  );
}
