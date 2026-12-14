"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/spaConfig";

export default function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="relative z-50 bg-[#1F1D1A] px-8 py-1.5 text-center text-[11px] text-[#FAF8F4] sm:px-10 sm:py-2 sm:text-xs">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2">
        <Sparkles className="hidden h-3.5 w-3.5 shrink-0 text-[#D9C39E] sm:inline" />
        <p className="truncate tracking-wide">
          <span className="hidden sm:inline text-[#E5DED2]">
            {SITE_CONFIG.announcementOffer}
          </span>
          <span className="sm:hidden text-[#E5DED2]">
            15% off Mon–Thu morning rituals
          </span>
          <Link
            href="/#booking"
            className="ml-1.5 font-semibold text-[#D9C39E] underline decoration-[#D9C39E]/50 underline-offset-4 transition hover:text-white"
          >
            Reserve →
          </Link>
        </p>
      </div>

      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss announcement"
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#E5DED2]/70 transition hover:bg-white/10 hover:text-white sm:right-3"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
