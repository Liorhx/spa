"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";
import { SPA_IMAGES } from "@/data/spaConfig";

interface HeroSectionProps {
  onBookExperience: () => void;
}

export default function HeroSection({ onBookExperience }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-[88vh] items-center justify-center overflow-hidden bg-[#1F1D1A] sm:min-h-[92vh]"
    >
      {/* Full-bleed luxury spa background */}
      <Image
        src={SPA_IMAGES.hero}
        alt="Serene luxury spa sanctuary with warm stone walls and candlelit hydrotherapy reflection pool"
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Subtle architectural dark veil for crisp contrast without muddy gradients */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#1F1D1A]/52"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E5DED2]/35 bg-[#1F1D1A]/45 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E5DED2] backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#D9C39E]" />
            Aurelia Sanctuary &amp; Holistic Spa
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 font-serif text-4xl font-medium leading-[1.08] tracking-tight text-[#FAF8F4] sm:text-6xl lg:text-[4.5rem]"
        >
          Discover the Art of Relaxation
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#F2EDE4]/92 sm:text-lg"
        >
          Escape the everyday and experience complete relaxation with our luxurious spa
          treatments.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-4"
        >
          <a
            href="#treatments"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#FAF8F4]/70 bg-[#FAF8F4]/10 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF8F4] backdrop-blur-sm transition hover:bg-[#FAF8F4] hover:text-[#1F1D1A] sm:w-auto"
          >
            <span>Explore Treatments</span>
            <ArrowRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={onBookExperience}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FAF8F4] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#1F1D1A] shadow-lg transition hover:bg-[#D9C39E] sm:w-auto"
          >
            <span>Book Your Experience</span>
          </button>
        </motion.div>
      </div>

      {/* Subtle Scroll Cue */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 text-[#FAF8F4]/75 transition hover:text-[#FAF8F4]"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-5 w-5" />
        </motion.div>
      </a>
    </section>
  );
}
