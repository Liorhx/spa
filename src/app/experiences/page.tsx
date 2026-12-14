import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import PackagesRedirectClient from "@/components/PackagesRedirectClient";
import GallerySection from "@/components/GallerySection";
import Footer from "@/components/Footer";
import { SITE_CONFIG } from "@/data/spaConfig";

export const metadata: Metadata = {
  title: `Sanctuary Experiences & Packages | ${SITE_CONFIG.brandName}`,
  description:
    "Discover multi-hour spa packages, romantic couple retreats, hydrotherapy lounges, and sanctuary etiquette.",
};

export default function ExperiencesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 bg-[#FAF8F4]">
        <section className="border-b border-[#E5DED2] bg-[#1F1D1A] py-16 text-[#FAF8F4] sm:py-20">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D9C39E]">
              Curated Wellness Journeys
            </span>
            <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight sm:text-5xl">
              Sanctuary Experiences &amp; Retreats
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#E5DED2]/85 sm:text-base">
              Unhurried half-day escapes, private candlelit couple suites, and calm
              hydrotherapy spaces designed for complete renewal.
            </p>
            <Link
              href="/#booking"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#D9C39E] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#1F1D1A] transition hover:bg-[#FAF8F4]"
            >
              <span>Reserve an Experience</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        <PackagesRedirectClient />
        <GallerySection />
      </main>

      <Footer />
    </div>
  );
}
