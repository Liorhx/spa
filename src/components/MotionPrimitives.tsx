"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

interface FadeInProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function FadeIn({
  children,
  className = "",
  delay = 0,
  y = 18,
}: FadeInProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
}: SectionHeadingProps) {
  const alignClass =
    align === "center" ? "mx-auto text-center items-center" : "text-left items-start";

  return (
    <FadeIn className={`flex max-w-2xl flex-col ${alignClass}`}>
      <span
        className={`inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] ${
          light ? "text-[#D9C39E]" : "text-[#8B7355]"
        }`}
      >
        <span
          className={`h-px w-6 ${light ? "bg-[#D9C39E]/60" : "bg-[#B89B6A]/70"}`}
        />
        {eyebrow}
        {align === "center" && (
          <span
            className={`h-px w-6 ${light ? "bg-[#D9C39E]/60" : "bg-[#B89B6A]/70"}`}
          />
        )}
      </span>

      <h2
        className={`mt-3 font-serif text-3xl font-medium tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15] ${
          light ? "text-[#FAF8F4]" : "text-[#1F1D1A]"
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-3.5 text-sm leading-relaxed sm:text-base ${
            light ? "text-[#E5DED2]/85" : "text-[#5E5850]"
          }`}
        >
          {subtitle}
        </p>
      )}
    </FadeIn>
  );
}
