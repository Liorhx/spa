"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { TREATMENTS, Treatment } from "@/data/spaConfig";
import { FadeIn, SectionHeading } from "./MotionPrimitives";

interface TreatmentsSectionProps {
  onSelectTreatment: (treatmentName: string) => void;
}

export default function TreatmentsSection({
  onSelectTreatment,
}: TreatmentsSectionProps) {
  return (
    <section
      id="treatments"
      className="scroll-mt-20 border-b border-[#E5DED2] bg-[#F2EDE4]/55 py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Signature Menu"
          title="Curated Spa Treatments"
          subtitle="Six restorative rituals thoughtfully crafted to release physical tension, nourish skin, and restore inner stillness."
        />

        <div className="mt-7 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
          {TREATMENTS.map((treatment: Treatment, index: number) => (
            <FadeIn key={treatment.id} delay={index * 0.06}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5DED2] bg-white shadow-xs transition duration-300 hover:-translate-y-1 hover:shadow-md">
                {/* Image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAE3D5]">
                  <Image
                    src={treatment.image}
                    alt={treatment.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-[#FAF8F4]/92 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1F1D1A] backdrop-blur-xs">
                    {treatment.category}
                  </span>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col justify-between p-4 sm:p-6">
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-serif text-xl font-medium text-[#1F1D1A] sm:text-2xl">
                        {treatment.name}
                      </h3>
                      <span className="shrink-0 font-serif text-lg font-semibold text-[#5E6B5C] sm:text-xl">
                        {treatment.price}
                      </span>
                    </div>

                    <div className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#8B7355] sm:mt-2">
                      <Clock className="h-3.5 w-3.5" />
                      <span>{treatment.duration}</span>
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#5E5850] sm:mt-3">
                      {treatment.shortDesc}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#E5DED2] pt-3.5 sm:mt-6 sm:pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectTreatment(treatment.name)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#1F1D1A] transition hover:text-[#5E6B5C]"
                    >
                      <span>Book Treatment</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>

                    <Link
                      href={`/treatments#${treatment.slug}`}
                      className="text-xs font-medium text-[#8B7355] underline decoration-[#E5DED2] underline-offset-4 transition hover:text-[#1F1D1A]"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mt-7 text-center sm:mt-12">
          <Link
            href="/treatments"
            className="inline-flex items-center gap-2 rounded-full border border-[#1F1D1A] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#1F1D1A] transition hover:bg-[#1F1D1A] hover:text-[#FAF8F4]"
          >
            <span>Explore Full Treatment Menu</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
