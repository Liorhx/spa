"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Leaf } from "lucide-react";
import { SPA_IMAGES } from "@/data/spaConfig";
import { FadeIn, SectionHeading } from "./MotionPrimitives";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-[#E5DED2] bg-[#FAF8F4] py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/* Left Image Frame */}
        <FadeIn className="lg:col-span-6">
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[#E5DED2] bg-[#F2EDE4] shadow-sm sm:aspect-[5/4]">
              <Image
                src={SPA_IMAGES.about}
                alt="Aurelia luxury private spa suite with twin linen massage beds and warm oak wall"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            {/* Quiet Luxury Accent Card */}
            <div className="mt-4 rounded-xl border border-[#E5DED2] bg-white p-5 shadow-sm sm:absolute sm:-bottom-6 sm:-right-6 sm:mt-0 sm:max-w-[260px]">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#5E6B5C]">
                <Leaf className="h-4 w-4" />
                <span>Holistic Ethos</span>
              </div>
              <p className="mt-2 font-serif text-xl font-medium text-[#1F1D1A]">
                12+ Years of Botanical Craft
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#5E5850]">
                Cold-pressed botanical oils, heated linen suites, and unhurried personal care.
              </p>
            </div>
          </div>
        </FadeIn>

        {/* Right Editorial Copy */}
        <div className="lg:col-span-6">
          <SectionHeading
            align="left"
            eyebrow="Our Sanctuary"
            title="A Quiet Refuge Crafted for Deep Restoration"
            subtitle="At Aurelia, every detail—from acoustic stone architecture and warm cedarwood light to custom-blended essential oils—is thoughtfully composed to slow down time."
          />

          <FadeIn delay={0.12}>
            <p className="mt-5 text-sm leading-relaxed text-[#5E5850] sm:text-base">
              Inspired by timeless Eastern healing rituals and modern anatomical
              bodywork, our private suites invite you to step away from constant digital
              noise. Before each treatment, your therapist conducts a brief sensory
              consultation to tailor pressure, warmth, and botanical aromas to your
              exact state of mind and body.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4 border-y border-[#E5DED2] py-6">
              <div>
                <p className="font-serif text-3xl font-medium text-[#1F1D1A]">100%</p>
                <p className="mt-1 text-xs text-[#5E5850]">Pure Botanical Oils</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-medium text-[#1F1D1A]">8</p>
                <p className="mt-1 text-xs text-[#5E5850]">Private Spa Suites</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-medium text-[#1F1D1A]">4.9★</p>
                <p className="mt-1 text-xs text-[#5E5850]">Guest Satisfaction</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                href="/experiences"
                className="inline-flex items-center gap-2 rounded-full bg-[#1F1D1A] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF8F4] transition hover:bg-[#5E6B5C]"
              >
                <span>Explore Sanctuary Experiences</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#treatments"
                className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1F1D1A] underline decoration-[#B89B6A] underline-offset-4 transition hover:text-[#5E6B5C]"
              >
                View Signature Treatments
              </a>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
