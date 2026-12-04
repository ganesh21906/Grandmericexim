import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";

interface FooterProps {
  settings: {
    companyName: string;
    contactEmail: string;
    contactPhone: string;
    officeAddress: string;
    llpNumber?: string | null;
    iecNumber?: string | null;
    gstinNumber?: string | null;
    linkedinUrl?: string | null;
    twitterUrl?: string | null;
  } | null;
}

export function Footer({ settings }: FooterProps) {
  const companyName = settings?.companyName || "GRANDMERIC EXIM LLP";
  const email = settings?.contactEmail || "grandmericexim@gmail.com";
  const phone = settings?.contactPhone || "+91 93456 32056 / +91 70105 32409";
  const address =
    settings?.officeAddress ||
    "73/10, 2nd Street, Sangarlingapuram, Kovilpatti - 628502, Tamil Nadu, India";

  return (
    <footer className="bg-[#0B1B2B] text-slate-300 border-t border-slate-800">
      <div className="corporate-container py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 shrink-0 flex items-center justify-center">
                <Image
                  src="/images/logo.png"
                  alt={`${companyName} Logo`}
                  width={64}
                  height={64}
                  className="h-full w-full object-contain scale-[1.35]"
                />
              </div>
              <span className="text-base font-bold tracking-tight text-white">
                {companyName}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              An India-based merchant exporting and international sourcing business
              connecting quality Indian manufacturers with global importers,
              distributors, and trading partners.
            </p>
            <div className="space-y-2 text-xs text-slate-300 pt-1">
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-amber-400 shrink-0" aria-hidden="true" />
                <span>{address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-amber-400 shrink-0" aria-hidden="true" />
                <a href={`mailto:${email}`} className="hover:text-white underline-offset-2 hover:underline">
                  {email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-amber-400 shrink-0" aria-hidden="true" />
                <span>{phone}</span>
              </div>
            </div>
          </div>

          {/* Corporate */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Corporate
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="inline-block py-1 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/products" className="inline-block py-1 hover:text-white transition-colors">
                  Product Catalogue
                </Link>
              </li>
              <li>
                <Link href="/sourcing" className="inline-block py-1 hover:text-white transition-colors">
                  Global Sourcing &amp; Supply
                </Link>
              </li>
              <li>
                <Link href="/directory" className="inline-block py-1 hover:text-white transition-colors">
                  Global Business Directory
                </Link>
              </li>
            </ul>
          </div>

          {/* Trade Portals */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Trade &amp; Partnerships
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/request-quote" className="inline-block py-1 hover:text-white transition-colors">
                  Request a Quotation (Buyers)
                </Link>
              </li>
              <li>
                <Link href="/become-supplier" className="inline-block py-1 hover:text-white transition-colors">
                  Become Our Supplier
                </Link>
              </li>
              <li>
                <Link href="/register" className="inline-block py-1 hover:text-white transition-colors">
                  Free Trade Account
                </Link>
              </li>
              <li>
                <Link href="/contact" className="inline-block py-1 hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Transparency */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Legal &amp; Governance
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy-policy" className="inline-block py-1 hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="inline-block py-1 hover:text-white transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/cookie-policy" className="inline-block py-1 hover:text-white transition-colors">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="inline-block py-1 hover:text-white transition-colors">
                  Disclaimer
                </Link>
              </li>
            </ul>

            {(settings?.llpNumber || settings?.iecNumber || settings?.gstinNumber) && (
              <div className="mt-5 pt-4 border-t border-slate-800 space-y-1 text-xs text-slate-300">
                {settings.llpNumber && <div>LLP ID: {settings.llpNumber}</div>}
                {settings.iecNumber && <div>IEC: {settings.iecNumber}</div>}
                {settings.gstinNumber && <div>GSTIN: {settings.gstinNumber}</div>}
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} {companyName}. All rights reserved.
            Merchant Exporter &amp; International Sourcing — Tamil Nadu, India.
          </p>
          <p>
            Distinct from third-party manufacturers; products are sourced through
            coordinated manufacturing partners.
          </p>
        </div>
      </div>
    </footer>
  );
}
