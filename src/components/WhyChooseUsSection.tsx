"use client";

import { Award, Droplets, HeartHandshake, ShieldCheck } from "lucide-react";
import { WHY_CHOOSE_US } from "@/data/spaConfig";
import { FadeIn, SectionHeading } from "./MotionPrimitives";

const PILLAR_ICONS = [Award, Droplets, ShieldCheck, HeartHandshake];

export default function WhyChooseUsSection() {
  return (
    <section className="border-b border-[#E5DED2] bg-[#FAF8F4] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The Aurelia Standard"
          title="Why Discerning Guests Choose Us"
          subtitle="True luxury lies in quiet consistency—immaculate hygiene, intuitive touch, and pure botanicals."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <FadeIn key={item.title} delay={idx * 0.08}>
                <div className="flex h-full flex-col rounded-2xl border border-[#E5DED2] bg-white p-7 transition hover:border-[#B89B6A]/60">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E5DED2] bg-[#F2EDE4] text-[#5E6B5C]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-serif text-2xl font-medium text-[#1F1D1A]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5E5850]">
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
