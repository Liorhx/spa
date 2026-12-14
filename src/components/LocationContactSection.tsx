"use client";

import Image from "next/image";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG, SPA_IMAGES, getWhatsAppBookingUrl } from "@/data/spaConfig";
import { FadeIn, SectionHeading } from "./MotionPrimitives";

export default function LocationContactSection() {
  const waUrl = getWhatsAppBookingUrl(
    `Hello ${SITE_CONFIG.brandName}, I have a question about visiting your spa.`
  );

  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-[#F2EDE4]/65 py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Visit Our Sanctuary"
          title="Location, Contact & Opening Hours"
          subtitle="Complimentary valet arrival, herbal welcome tea, and private check-in await you."
        />

        <div className="mt-7 grid grid-cols-1 gap-5 sm:mt-12 sm:gap-8 lg:grid-cols-12">
          {/* Contact & Hours Card */}
          <FadeIn className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E5DED2] bg-white p-5 shadow-xs sm:p-9">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F2EDE4] text-[#5E6B5C]">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8B7355]">
                      Sanctuary Address (Editable Placeholder)
                    </h3>
                    <p className="mt-1.5 font-serif text-xl font-medium text-[#1F1D1A]">
                      {SITE_CONFIG.addressLine1}
                    </p>
                    <p className="text-sm text-[#5E5850]">
                      {SITE_CONFIG.addressLine2} • {SITE_CONFIG.landmark}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 border-t border-[#E5DED2] pt-6">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F2EDE4] text-[#5E6B5C]">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div className="w-full">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8B7355]">
                      Opening Hours
                    </h3>
                    <div className="mt-2 space-y-1.5 text-sm">
                      {SITE_CONFIG.openingHours.map((row) => (
                        <div
                          key={row.days}
                          className="flex items-center justify-between border-b border-dashed border-[#E5DED2] pb-1.5 last:border-none last:pb-0"
                        >
                          <span className="font-medium text-[#1F1D1A]">
                            {row.days}
                          </span>
                          <span className="text-[#5E5850]">{row.hours}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 border-t border-[#E5DED2] pt-6 sm:grid-cols-2">
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="flex items-center gap-3 rounded-xl border border-[#E5DED2] bg-[#FAF8F4] p-3.5 transition hover:border-[#B89B6A]"
                  >
                    <Phone className="h-4 w-4 text-[#5E6B5C]" />
                    <div>
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#8B7355]">
                        Concierge Phone
                      </span>
                      <span className="text-sm font-semibold text-[#1F1D1A]">
                        {SITE_CONFIG.phoneDisplay}
                      </span>
                    </div>
                  </a>

                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="flex items-center gap-3 rounded-xl border border-[#E5DED2] bg-[#FAF8F4] p-3.5 transition hover:border-[#B89B6A]"
                  >
                    <Mail className="h-4 w-4 text-[#5E6B5C]" />
                    <div>
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#8B7355]">
                        Email Desk
                      </span>
                      <span className="text-sm font-semibold text-[#1F1D1A]">
                        {SITE_CONFIG.email}
                      </span>
                    </div>
                  </a>
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1F1D1A] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F4] transition hover:bg-[#5E6B5C]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Call Concierge
                </a>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#5E6B5C] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#5E6B5C] transition hover:bg-[#5E6B5C] hover:text-white"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp Chat
                </a>
              </div>
            </div>
          </FadeIn>

          {/* Sanctuary Architectural Preview */}
          <FadeIn delay={0.1} className="lg:col-span-6">
            <div className="relative h-full min-h-[260px] overflow-hidden rounded-2xl border border-[#E5DED2] bg-[#EAE3D5] sm:min-h-[340px]">
              <Image
                src={SPA_IMAGES.lounge}
                alt="Aurelia wellness sanctuary arrival lounge and quiet garden courtyard"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-x-4 bottom-4 rounded-xl border border-[#E5DED2]/50 bg-[#1F1D1A]/80 p-5 text-[#FAF8F4] backdrop-blur-md">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D9C39E]">
                  Arrival Etiquette
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#E5DED2]">
                  We invite you to arrive 15 minutes prior to your scheduled ritual to
                  unwind in our herbal tea lounge and select your aromatic oil blend.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
