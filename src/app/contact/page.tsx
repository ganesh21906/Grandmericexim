import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact GRANDMERIC EXIM in Tamil Nadu, India for international trade, product sourcing, and partnership enquiries.",
};

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const settings = await prisma.siteSettings
    .findUnique({
      where: { id: "default" },
    })
    .catch(() => null);

  const email = settings?.contactEmail || "grandmericexim@gmail.com";
  const phone = settings?.contactPhone || "+91 93456 32056 / +91 70105 32409";
  const whatsapp = settings?.whatsappNumber || "+91 93456 32056";
  const address =
    settings?.officeAddress ||
    "73/10, 2nd Street, Sangarlingapuram, Kovilpatti - 628502, Tamil Nadu, India";

  return (
    <div className="bg-[#F8F9FB] py-12 sm:py-16">
      <div className="corporate-container">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
            Contact Us
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0B1B2B]">
            Connect With Our Trade Desk
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Reach out for international buyer enquiries, supplier partnerships,
            or general corporate communication.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-6">
            <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
              <h2 className="text-base font-semibold text-[#0B1B2B]">
                Corporate Contact Details
              </h2>

              <div className="space-y-4 text-sm text-slate-600">
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-amber-700 shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-slate-800">Location</div>
                    <div>{address}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="h-4 w-4 text-amber-700 shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-slate-800">Official Email</div>
                    <a href={`mailto:${email}`} className="hover:underline">
                      {email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="h-4 w-4 text-amber-700 shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-slate-800">Phone</div>
                    <div>{phone}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="h-4 w-4 text-amber-700 shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-slate-800">WhatsApp</div>
                    <div>{whatsapp}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <iframe
                title="Kovilpatti, Tamil Nadu, India Map"
                src="https://maps.google.com/maps?q=Kovilpatti%2C%20Tamil%20Nadu%2C%20India&t=&z=12&ie=UTF8&iwloc=&output=embed"
                className="h-56 w-full border-0"
                loading="lazy"
              />
            </div>
          </div>

          <div className="lg:col-span-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
