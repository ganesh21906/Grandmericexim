import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CookieBanner } from "@/components/CookieBanner";
import { EnquiryDrawerProvider } from "@/components/EnquiryDrawerContext";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const fontSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

const fontSerif = Source_Serif_4({
  variable: "--font-serif",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await prisma.siteSettings
    .findUnique({ where: { id: "default" } })
    .catch(() => null);

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.grandmericexim.com";
  const title =
    settings?.seoTitle ||
    "GRANDMERIC EXIM | Indian Merchant Exporter & Global B2B Sourcing";
  const description =
    settings?.seoDescription ||
    "GRANDMERIC EXIM connects quality Indian manufacturers in Tamil Nadu—starting with Kovilpatti safety matches—with global importers and international buyers.";

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: title,
      template: "%s | GRANDMERIC EXIM",
    },
    description,
    icons: {
      icon: "/images/logo.png",
      apple: "/images/logo.png",
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: "GRANDMERIC EXIM",
      title,
      description,
      images: [{ url: "/images/hero-trade.jpg", width: 1200, height: 675 }],
    },
    alternates: {
      canonical: "/",
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [user, settings] = await Promise.all([
    getCurrentUser(),
    prisma.siteSettings.findUnique({ where: { id: "default" } }).catch(() => null),
  ]);

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: settings?.companyName || "GRANDMERIC EXIM",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.grandmericexim.com",
    description:
      settings?.seoDescription ||
      "India-based merchant exporter and international sourcing enterprise.",
    address: {
      "@type": "PostalAddress",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "International Trade & Sourcing",
      email: settings?.contactEmail || "trade@grandmericexim.com",
    },
  };

  return (
    <html
      lang="en"
      className={`${fontSans.variable} ${fontSerif.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-[#F8F9FB] text-slate-900 overflow-x-clip">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <EnquiryDrawerProvider>
          <Navbar
            companyName={settings?.companyName || "GRANDMERIC EXIM LLP"}
            user={
              user ? { id: user.id, name: user.name, role: user.role } : null
            }
          />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer settings={settings} />
          <CookieBanner />
        </EnquiryDrawerProvider>
      </body>
    </html>
  );
}
