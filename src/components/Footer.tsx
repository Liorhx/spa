import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG, TREATMENTS, getWhatsAppBookingUrl } from "@/data/spaConfig";

export default function Footer() {
  const waUrl = getWhatsAppBookingUrl(
    `Hello ${SITE_CONFIG.brandName}, I would like to book an appointment.`
  );

  return (
    <footer className="bg-[#1F1D1A] text-[#E5DED2]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-7 sm:gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D9C39E]/50 font-serif text-xl font-semibold text-[#FAF8F4]">
                A
              </span>
              <div>
                <span className="block font-serif text-xl font-semibold tracking-wide text-[#FAF8F4]">
                  {SITE_CONFIG.brandName}
                </span>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-[#D9C39E]">
                  {SITE_CONFIG.tagline}
                </span>
              </div>
            </div>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#E5DED2]/75">
              A serene sanctuary dedicated to mindful bodywork, pure botanical
              formulations, and restorative stillness.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href={SITE_CONFIG.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#E5DED2] transition hover:border-[#D9C39E] hover:text-[#D9C39E]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href={SITE_CONFIG.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#E5DED2] transition hover:border-[#D9C39E] hover:text-[#D9C39E]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href={SITE_CONFIG.socialLinks.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#E5DED2] transition hover:border-[#D9C39E] hover:text-[#D9C39E]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <path d="m10 15 5-3-5-3v6Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D9C39E]">
              Sanctuary
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E5DED2]/80">
              <li>
                <Link href="/" className="transition hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#about" className="transition hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/treatments" className="transition hover:text-white">
                  Treatments
                </Link>
              </li>
              <li>
                <Link href="/experiences" className="transition hover:text-white">
                  Experiences
                </Link>
              </li>
              <li>
                <Link href="/#reviews" className="transition hover:text-white">
                  Guest Reviews
                </Link>
              </li>
              <li>
                <Link href="/#booking" className="transition hover:text-white">
                  Book Appointment
                </Link>
              </li>
            </ul>
          </div>

          {/* Treatments */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D9C39E]">
              Signature Rituals
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E5DED2]/80">
              {TREATMENTS.map((t) => (
                <li key={t.id}>
                  <Link
                    href={`/treatments#${t.slug}`}
                    className="transition hover:text-white"
                  >
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D9C39E]">
              Concierge &amp; Hours
            </h3>
            <div className="mt-4 space-y-2.5 text-sm text-[#E5DED2]/80">
              <p>{SITE_CONFIG.addressLine1}</p>
              <p>{SITE_CONFIG.addressLine2}</p>
              <a
                href={SITE_CONFIG.phoneHref}
                className="flex items-center gap-2 pt-1 font-medium text-[#FAF8F4] hover:text-[#D9C39E]"
              >
                <Phone className="h-3.5 w-3.5 text-[#D9C39E]" />
                {SITE_CONFIG.phoneDisplay}
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-medium text-[#FAF8F4] hover:text-[#D9C39E]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#D9C39E]" />
                WhatsApp Booking
              </a>
              <div className="pt-2 text-xs text-[#E5DED2]/65">
                {SITE_CONFIG.openingHours.map((h) => (
                  <p key={h.days}>
                    {h.days}: {h.hours}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-5 text-center text-xs text-[#E5DED2]/60 sm:mt-12 sm:flex-row sm:pt-6 sm:text-left">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <p>Replace placeholder address &amp; phone details in src/data/spaConfig.ts</p>
        </div>
      </div>
    </footer>
  );
}
