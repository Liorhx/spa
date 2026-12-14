"use client";

import Image from "next/image";
import { Check, Clock } from "lucide-react";
import { SPA_PACKAGES } from "@/data/spaConfig";
import { FadeIn, SectionHeading } from "./MotionPrimitives";

interface PackagesSectionProps {
  onSelectPackage: (packageName: string) => void;
}

export default function PackagesSection({
  onSelectPackage,
}: PackagesSectionProps) {
  return (
    <section
      id="experiences"
      className="scroll-mt-20 border-b border-[#E5DED2] bg-[#F2EDE4]/55 py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Curated Journeys"
          title="Special Spa Packages"
          subtitle="Multi-ritual sanctuary journeys designed for unhurried immersion and thoughtful value."
        />

        <div className="mt-7 grid grid-cols-1 gap-5 sm:mt-12 sm:gap-8 lg:grid-cols-3">
          {SPA_PACKAGES.map((pkg, idx) => (
            <FadeIn key={pkg.id} delay={idx * 0.08}>
              <div
                className={`flex h-full flex-col overflow-hidden rounded-2xl border transition duration-300 hover:-translate-y-1 ${
                  pkg.featured
                    ? "border-[#B89B6A] bg-[#1F1D1A] text-[#FAF8F4] shadow-lg"
                    : "border-[#E5DED2] bg-white text-[#1F1D1A] shadow-xs"
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#2E2A25]">
                  <Image
                    src={pkg.image}
                    alt={pkg.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                  {pkg.savingsLabel && (
                    <span
                      className={`absolute right-4 top-4 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] ${
                        pkg.featured
                          ? "bg-[#D9C39E] text-[#1F1D1A]"
                          : "bg-[#FAF8F4]/95 text-[#1F1D1A]"
                      }`}
                    >
                      {pkg.savingsLabel}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between text-xs font-medium">
                      <span
                        className={`inline-flex items-center gap-1.5 ${
                          pkg.featured ? "text-[#D9C39E]" : "text-[#8B7355]"
                        }`}
                      >
                        <Clock className="h-3.5 w-3.5" />
                        {pkg.duration}
                      </span>
                      <span className="font-serif text-2xl font-semibold">
                        {pkg.price}
                      </span>
                    </div>

                    <h3 className="mt-3 font-serif text-2xl font-medium">
                      {pkg.name}
                    </h3>
                    <p
                      className={`mt-1.5 text-sm ${
                        pkg.featured ? "text-[#E5DED2]/80" : "text-[#5E5850]"
                      }`}
                    >
                      {pkg.subtitle}
                    </p>

                    <ul
                      className={`mt-6 space-y-3 border-t pt-5 text-sm ${
                        pkg.featured ? "border-[#FAF8F4]/15" : "border-[#E5DED2]"
                      }`}
                    >
                      {pkg.includes.map((inc) => (
                        <li key={inc} className="flex items-start gap-2.5">
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              pkg.featured ? "text-[#D9C39E]" : "text-[#5E6B5C]"
                            }`}
                          />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPackage(pkg.name)}
                    className={`mt-6 w-full rounded-full py-3 text-xs font-semibold uppercase tracking-[0.16em] transition sm:mt-8 sm:py-3.5 ${
                      pkg.featured
                        ? "bg-[#D9C39E] text-[#1F1D1A] hover:bg-[#FAF8F4]"
                        : "bg-[#1F1D1A] text-[#FAF8F4] hover:bg-[#5E6B5C]"
                    }`}
                  >
                    Reserve This Package
                  </button>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
