"use client";

import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { SITE_CONFIG, SPA_IMAGES, getWhatsAppBookingUrl } from "@/data/spaConfig";
import { FadeIn } from "./MotionPrimitives";

interface PromotionalBannerProps {
  onClaimOffer: () => void;
}

export default function PromotionalBanner({
  onClaimOffer,
}: PromotionalBannerProps) {
  const waOfferUrl = getWhatsAppBookingUrl(
    `Hello ${SITE_CONFIG.brandName}, I would like to claim the Weekday Serenity Privilege (15% off morning rituals).`
  );

  return (
    <section className="relative overflow-hidden bg-[#1F1D1A] py-12 text-[#FAF8F4] sm:py-20 lg:py-28">
      <Image
        src={SPA_IMAGES.promo}
        alt="Tranquil spa relaxation lounge bathed in warm natural afternoon sunlight"
        fill
        sizes="100vw"
        className="object-cover opacity-35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#1F1D1A]/55"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <FadeIn>
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.24em] text-[#D9C39E]">
            Seasonal Sanctuary Privilege
          </span>
          <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight sm:text-5xl">
            Midweek Stillness, Elevated
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#E5DED2]/90 sm:text-base">
            Enjoy 15% privilege on all 60 and 90-minute signature treatments booked
            between Monday and Thursday before 2:00 PM—complete with complimentary herbal
            steam access.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <button
              type="button"
              onClick={onClaimOffer}
              className="w-full rounded-full bg-[#D9C39E] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#1F1D1A] transition hover:bg-[#FAF8F4] sm:w-auto"
            >
              Claim Offer &amp; Book
            </button>
            <a
              href={waOfferUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#FAF8F4]/50 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF8F4] transition hover:bg-[#FAF8F4]/10 sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Concierge</span>
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
