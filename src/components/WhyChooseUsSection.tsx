"use client";

import { Award, Droplets, HeartHandshake, ShieldCheck } from "lucide-react";
import { WHY_CHOOSE_US } from "@/data/spaConfig";
import { FadeIn, SectionHeading } from "./MotionPrimitives";

const PILLAR_ICONS = [Award, Droplets, ShieldCheck, HeartHandshake];

export default function WhyChooseUsSection() {
  return (
    <section className="border-b border-[#E5DED2] bg-[#FAF8F4] py-10 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The Aurelia Standard"
          title="Why Discerning Guests Choose Us"
          subtitle="True luxury lies in quiet consistency—immaculate hygiene, intuitive touch, and pure botanicals."
        />

        <div className="mt-7 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <FadeIn key={item.title} delay={idx * 0.08}>
                <div className="flex h-full flex-col rounded-2xl border border-[#E5DED2] bg-white p-5 transition hover:border-[#B89B6A]/60 sm:p-7">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5DED2] bg-[#F2EDE4] text-[#5E6B5C] sm:h-12 sm:w-12">
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>
                  <h3 className="mt-4 font-serif text-xl font-medium text-[#1F1D1A] sm:mt-5 sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5E5850] sm:mt-2.5">
                    {item.desc}
                  </p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
