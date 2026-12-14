import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Clock } from "lucide-react";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE_CONFIG, TREATMENTS, getWhatsAppBookingUrl } from "@/data/spaConfig";

export const metadata: Metadata = {
  title: `Signature Treatments | ${SITE_CONFIG.brandName}`,
  description:
    "Explore our luxury massage therapies, aromatherapy rituals, hot stone healing, exfoliating body scrubs, and couple sanctuary experiences.",
};

export default function TreatmentsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 bg-[#FAF8F4]">
        {/* Editorial Page Header */}
        <section className="border-b border-[#E5DED2] bg-[#F2EDE4]/70 py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8B7355]">
              Full Treatment Compendium
            </span>
            <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-[#1F1D1A] sm:text-5xl">
              Restorative Rituals &amp; Therapies
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#5E5850] sm:text-base">
              Every session begins with a warm herbal infusion and personalized pressure
              &amp; aroma consultation inside a private acoustic suite.
            </p>
          </div>
        </section>

        {/* Detailed Treatment Rows */}
        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
            {TREATMENTS.map((treatment, idx) => {
              const waUrl = getWhatsAppBookingUrl(
                `Hello ${SITE_CONFIG.brandName}, I would like to reserve "${treatment.name}" (${treatment.duration} - ${treatment.price}).`
              );
              const reversed = idx % 2 === 1;

              return (
                <article
                  id={treatment.slug}
                  key={treatment.id}
                  className="scroll-mt-24 grid grid-cols-1 items-center gap-8 rounded-3xl border border-[#E5DED2] bg-white p-5 shadow-xs sm:p-8 lg:grid-cols-12 lg:gap-12"
                >
                  <div
                    className={`relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#EAE3D5] lg:col-span-5 ${
                      reversed ? "lg:order-2" : ""
                    }`}
                  >
                    <Image
                      src={treatment.image}
                      alt={treatment.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                  </div>

                  <div
                    className={`lg:col-span-7 ${reversed ? "lg:order-1" : ""}`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-[#F2EDE4] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8B7355]">
                        {treatment.category}
                      </span>
                      <div className="flex items-center gap-4">
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5E5850]">
                          <Clock className="h-3.5 w-3.5 text-[#8B7355]" />
                          {treatment.duration}
                        </span>
                        <span className="font-serif text-2xl font-semibold text-[#5E6B5C]">
                          {treatment.price}
                        </span>
                      </div>
                    </div>

                    <h2 className="mt-3 font-serif text-3xl font-medium text-[#1F1D1A]">
                      {treatment.name}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#5E5850] sm:text-base">
                      {treatment.fullDesc}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-[#E5DED2] pt-4">
                      {treatment.benefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-center gap-2.5 text-sm text-[#1F1D1A]"
                        >
                          <Check className="h-4 w-4 shrink-0 text-[#5E6B5C]" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <Link
                        href="/#booking"
                        className="inline-flex items-center gap-2 rounded-full bg-[#1F1D1A] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF8F4] transition hover:bg-[#5E6B5C]"
                      >
                        <span>Book Appointment</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[#5E6B5C] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#5E6B5C] transition hover:bg-[#5E6B5C] hover:text-white"
                      >
                        WhatsApp Concierge
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
