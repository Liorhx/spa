"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GALLERY_ITEMS, GalleryItem } from "@/data/spaConfig";
import { FadeIn, SectionHeading } from "./MotionPrimitives";

const CATEGORIES: Array<"All" | GalleryItem["category"]> = [
  "All",
  "Treatment Suites",
  "Botanicals & Oils",
  "Hydrotherapy & Lounge",
];

export default function GallerySection() {
  const [activeCategory, setActiveCategory] =
    useState<"All" | GalleryItem["category"]>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    activeCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIndex, filteredItems.length]);

  const activeItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  return (
    <section
      id="gallery"
      className="scroll-mt-20 border-b border-[#E5DED2] bg-[#FAF8F4] py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Visual Sanctuary"
          title="Inside Our Quiet Spaces"
          subtitle="Explore our travertine hydrotherapy hall, private treatment suites, and small-batch apothecary rituals."
        />

        {/* Category Filter Tabs */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:mt-9">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
                className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                  isActive
                    ? "bg-[#1F1D1A] text-[#FAF8F4]"
                    : "border border-[#E5DED2] bg-white text-[#5E5850] hover:border-[#B89B6A] hover:text-[#1F1D1A]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {filteredItems.map((item, idx) => (
            <FadeIn key={item.id} delay={idx * 0.05}>
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#E5DED2] bg-[#EAE3D5] text-left focus:outline-none focus:ring-2 focus:ring-[#B89B6A]"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#1F1D1A]/0 transition-colors duration-300 group-hover:bg-[#1F1D1A]/45" />

                <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF8F4]/90 text-[#1F1D1A] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </span>

                <div className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-[#1F1D1A]/85 via-[#1F1D1A]/45 to-transparent p-5 text-[#FAF8F4] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D9C39E]">
                    {item.category}
                  </span>
                  <h3 className="mt-1 font-serif text-xl font-medium">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#E5DED2]/90">
                    {item.caption}
                  </p>
                </div>
              </button>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* Interactive Lightbox */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1D1A]/90 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-[#1F1D1A] text-[#FAF8F4] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close gallery viewer"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#1F1D1A]/75 text-[#FAF8F4] transition hover:bg-[#FAF8F4] hover:text-[#1F1D1A]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-[16/10] w-full bg-[#141311]">
                <Image
                  src={activeItem.image}
                  alt={activeItem.alt}
                  fill
                  sizes="90vw"
                  className="object-cover"
                />
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-white/10 px-6 py-4">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D9C39E]">
                    {activeItem.category}
                  </span>
                  <h3 className="font-serif text-2xl font-medium">
                    {activeItem.title}
                  </h3>
                  <p className="text-xs text-[#E5DED2]/80">{activeItem.caption}</p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) %
                          filteredItems.length
                      )
                    }
                    aria-label="Previous image"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition hover:bg-white/15"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                    }
                    aria-label="Next image"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition hover:bg-white/15"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
