"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck, Menu, Phone, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/spaConfig";

interface NavbarProps {
  onBookNow?: () => void;
}

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Treatments", href: "/treatments" },
  { label: "Experiences", href: "/experiences" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar({ onBookNow }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-[#E5DED2] bg-[#FAF8F4]/95 shadow-[0_6px_24px_rgba(31,29,26,0.06)] backdrop-blur-md"
          : "border-b border-[#E5DED2]/60 bg-[#FAF8F4]/90 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 sm:py-3.5 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="group flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B89B6A]/50 bg-[#F2EDE4] font-serif text-xl font-semibold text-[#1F1D1A] transition group-hover:border-[#B89B6A]">
            A
          </span>
          <div className="leading-tight">
            <span className="block font-serif text-xl font-semibold tracking-wide text-[#1F1D1A]">
              {SITE_CONFIG.brandShort}
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-[#8B7355]">
              Wellness &amp; Spa
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-xs font-semibold uppercase tracking-[0.16em] text-[#4A453F] transition hover:text-[#1F1D1A]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold tracking-wider text-[#5E5850] transition hover:text-[#1F1D1A]"
          >
            <Phone className="h-3.5 w-3.5 text-[#8B7355]" />
            <span>{SITE_CONFIG.phoneDisplay}</span>
          </a>

          {onBookNow ? (
            <button
              type="button"
              onClick={onBookNow}
              className="inline-flex items-center gap-2 rounded-full bg-[#1F1D1A] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F4] transition hover:bg-[#5E6B5C]"
            >
              <CalendarCheck className="h-3.5 w-3.5" />
              <span>Book Now</span>
            </button>
          ) : (
            <Link
              href="/#booking"
              className="inline-flex items-center gap-2 rounded-full bg-[#1F1D1A] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F4] transition hover:bg-[#5E6B5C]"
            >
              <CalendarCheck className="h-3.5 w-3.5" />
              <span>Book Now</span>
            </Link>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="inline-flex items-center justify-center rounded-full border border-[#E5DED2] bg-white p-2.5 text-[#1F1D1A] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#E5DED2] bg-[#FAF8F4] md:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-3 py-2.5 text-sm font-medium text-[#1F1D1A] transition hover:bg-[#F2EDE4]"
                >
                  {item.label}
                </Link>
              ))}

              <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-[#E5DED2] pt-3">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D4CBB8] bg-white py-2.5 text-xs font-semibold text-[#1F1D1A]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Call Us
                </a>
                <Link
                  href="/#booking"
                  onClick={() => {
                    setMobileOpen(false);
                    onBookNow?.();
                  }}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#1F1D1A] py-2.5 text-xs font-semibold uppercase tracking-wider text-[#FAF8F4]"
                >
                  Book Now
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
