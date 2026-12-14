"use client";

import { Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/spaConfig";
import { FadeIn, SectionHeading } from "./MotionPrimitives";

export default function TestimonialsSection() {
  return (
    <section className="border-b border-[#E5DED2] bg-[#F2EDE4]/55 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Guest Reflections"
          title="Words From Our Sanctuary Guests"
          subtitle="Experiences shared by guests who made stillness part of their routine."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <FadeIn key={item.id} delay={idx * 0.08}>
              <blockquote className="flex h-full flex-col justify-between rounded-2xl border border-[#E5DED2] bg-white p-7 shadow-xs">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1 text-[#B89B6A]">
                      {Array.from({ length: item.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-[#B89B6A] text-[#B89B6A]"
                        />
                      ))}
                    </div>
                    <Quote className="h-5 w-5 text-[#E5DED2]" />
                  </div>

                  <p className="mt-5 font-serif text-xl leading-relaxed text-[#1F1D1A]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <footer className="mt-6 border-t border-[#E5DED2] pt-4">
                  <p className="text-sm font-semibold text-[#1F1D1A]">{item.name}</p>
                  <p className="mt-0.5 text-xs text-[#8B7355]">
                    {item.role} • {item.treatment}
                  </p>
                </footer>
              </blockquote>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
