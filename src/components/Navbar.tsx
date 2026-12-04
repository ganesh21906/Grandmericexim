"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Globe, User, ShieldCheck } from "lucide-react";

interface NavbarProps {
  companyName?: string;
  user?: {
    id: string;
    name: string;
    role: string;
  } | null;
}

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/sourcing", label: "Global Sourcing" },
  { href: "/directory", label: "Business Directory" },
  { href: "/become-supplier", label: "Become a Supplier" },
  { href: "/contact", label: "Contact" },
];

export function Navbar({ companyName = "GRANDMERIC EXIM", user }: NavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      {/* Top corporate utility bar */}
      <div className="bg-[#0B1B2B] text-slate-200 text-xs">
        <div className="corporate-container flex items-center justify-between py-1.5 gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Globe className="h-3.5 w-3.5 text-amber-400 shrink-0" aria-hidden="true" />
            <span className="truncate">
              International Merchant Export &amp; Sourcing — Tamil Nadu, India
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-4 shrink-0">
            {user ? (
              <>
                <Link
                  href="/account"
                  className="flex items-center gap-1.5 hover:text-white transition-colors py-0.5"
                >
                  <User className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{user.name}</span>
                </Link>
                {user.role === "ADMIN" && (
                  <Link
                    href="/admin"
                    className="flex items-center gap-1 text-amber-300 hover:text-amber-200 font-medium py-0.5"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Admin Console</span>
                  </Link>
                )}
              </>
            ) : (
              <div className="flex items-center gap-3">
                <Link href="/login" className="hover:text-white transition-colors py-0.5">
                  Sign In
                </Link>
                <span className="text-slate-500" aria-hidden="true">|</span>
                <Link href="/register" className="hover:text-white transition-colors py-0.5">
                  Free Trade Account
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="corporate-container flex items-center justify-between py-3 gap-4">
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="h-11 w-11 sm:h-13 sm:w-13 shrink-0 flex items-center justify-center">
            <Image
              src="/images/logo.png"
              alt={`${companyName} Logo`}
              width={64}
              height={64}
              priority
              className="h-full w-full object-contain scale-[1.35]"
            />
          </div>
          <div>
            <span className="block text-sm sm:text-base font-bold tracking-tight text-[#0B1B2B]">
              {companyName}
            </span>
            <span className="block text-[10px] uppercase tracking-[0.18em] text-slate-500">
              Global Trade &amp; Sourcing
            </span>
          </div>
        </Link>

        {/* Desktop horizontal links (1280px+) */}
        <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-0.5 2xl:gap-1">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex items-center min-h-[40px] px-2.5 2xl:px-3 py-2 text-[13px] 2xl:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                  active
                    ? "text-[#0B1B2B] bg-slate-100"
                    : "text-slate-600 hover:text-[#0B1B2B] hover:bg-slate-50"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Link
            href="/request-quote"
            className="hidden sm:inline-flex items-center justify-center min-h-[44px] rounded-md bg-[#0B1B2B] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#152c44] transition-colors whitespace-nowrap"
          >
            Request a Quote
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="xl:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-md p-2 text-slate-700 hover:bg-slate-100"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="xl:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto"
        >
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center min-h-[44px] rounded-md px-3 py-2.5 text-sm font-medium ${
                  active
                    ? "bg-slate-100 text-[#0B1B2B]"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="pt-3 border-t border-slate-200 flex flex-col gap-2">
            <Link
              href="/request-quote"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center min-h-[44px] w-full rounded-md bg-[#0B1B2B] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Request a Quote
            </Link>
            {user ? (
              <div className="flex gap-2">
                <Link
                  href="/account"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 flex items-center justify-center min-h-[44px] rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700"
                >
                  My Account
                </Link>
                {user.role === "ADMIN" && (
                  <Link
                    href="/admin"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 flex items-center justify-center min-h-[44px] rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-sm font-medium text-amber-900"
                  >
                    Admin
                  </Link>
                )}
              </div>
            ) : (
              <div className="flex gap-2">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 flex items-center justify-center min-h-[44px] rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 flex items-center justify-center min-h-[44px] rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
