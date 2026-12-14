"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Pause, Play, Sparkles } from "lucide-react";

interface HeroSectionProps {
  onBookExperience: () => void;
}

export default function HeroSection({ onBookExperience }: HeroSectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      id="home"
      className="relative flex flex-col overflow-hidden bg-[#1F1D1A] md:min-h-[88vh] md:items-center md:justify-center lg:min-h-[92vh]"
    >
      {/* Responsive Video Container: full uncropped 16:9 on mobile with seamless bottom feather, full-bleed on desktop */}
      <div className="relative aspect-video w-full shrink-0 overflow-hidden bg-[#1F1D1A] md:absolute md:inset-0 md:aspect-auto md:h-full">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/hero-video-poster.webp"
          aria-label="Client receiving a soothing luxury spa massage treatment"
          className="h-full w-full object-cover object-center"
        >
          <source src="/videos/hero-spa.mp4" type="video/mp4" />
        </video>

        {/* Subtle full-frame contrast veil on desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden bg-[#1F1D1A]/50 md:block"
        />

        {/* Smooth feathered dissolve on mobile so video blends seamlessly into the hero panel */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#1F1D1A] via-[#1F1D1A]/65 to-transparent md:hidden"
        />

        {/* Ambient Video Toggle */}
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={isPlaying ? "Pause background video" : "Play background video"}
          className="absolute right-3 top-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#1F1D1A]/55 px-2.5 py-1.5 text-[11px] font-medium text-[#FAF8F4] backdrop-blur-sm transition hover:bg-[#1F1D1A]/85 md:bottom-7 md:right-8 md:top-auto md:px-3"
        >
          {isPlaying ? (
            <>
              <Pause className="h-3 w-3" />
              <span className="hidden sm:inline">Pause Film</span>
            </>
          ) : (
            <>
              <Play className="h-3 w-3" />
              <span className="hidden sm:inline">Play Film</span>
            </>
          )}
        </button>
      </div>

      {/* Hero Copy — pulls gently upward into the feathered video edge on mobile */}
      <div className="relative z-10 mx-auto -mt-5 max-w-4xl px-4 pb-8 pt-1 text-center sm:px-6 md:mt-0 md:py-20 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5DED2]/30 bg-[#1F1D1A]/80 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E5DED2] backdrop-blur-sm sm:gap-2 sm:px-4 sm:py-1.5 sm:text-[11px] sm:tracking-[0.22em]">
            <Sparkles className="h-3 w-3 text-[#D9C39E] sm:h-3.5 sm:w-3.5" />
            Aurelia Sanctuary &amp; Holistic Spa
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 font-serif text-[2rem] font-medium leading-[1.08] tracking-tight text-[#FAF8F4] sm:mt-5 sm:text-5xl md:text-6xl lg:text-[4.5rem]"
        >
          Discover the Art of Relaxation
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-[#E5DED2]/90 sm:mt-5 sm:max-w-2xl sm:text-lg"
        >
          Escape the everyday and experience complete relaxation with our luxurious spa
          treatments.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 grid grid-cols-2 gap-2 sm:mt-9 sm:flex sm:flex-row sm:items-center sm:justify-center sm:gap-4"
        >
          <a
            href="#treatments"
            className="inline-flex items-center justify-center gap-1 rounded-full border border-[#FAF8F4]/60 bg-[#FAF8F4]/10 px-2.5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#FAF8F4] backdrop-blur-sm transition hover:bg-[#FAF8F4] hover:text-[#1F1D1A] sm:px-7 sm:py-3.5 sm:text-xs sm:tracking-[0.16em]"
          >
            <span className="truncate">Explore Treatments</span>
            <ArrowRight className="h-3 w-3 shrink-0 sm:h-4 sm:w-4" />
          </a>

          <button
            type="button"
            onClick={onBookExperience}
            className="inline-flex items-center justify-center gap-1 rounded-full bg-[#FAF8F4] px-2.5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#1F1D1A] shadow-lg transition hover:bg-[#D9C39E] sm:px-8 sm:py-3.5 sm:text-xs sm:tracking-[0.16em]"
          >
            <span className="truncate">Book Your Experience</span>
          </button>
        </motion.div>
      </div>

      {/* Subtle Scroll Cue (Desktop) */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 text-[#FAF8F4]/75 transition hover:text-[#FAF8F4] md:block"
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
