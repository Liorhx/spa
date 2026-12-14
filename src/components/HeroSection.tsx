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
      className="relative flex min-h-[88vh] items-center justify-center overflow-hidden bg-[#1F1D1A] sm:min-h-[92vh]"
    >
      {/* Live Client Spa Treatment Background Video */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/images/hero-video-poster.webp"
        aria-label="Client receiving a soothing luxury spa massage treatment"
        className="absolute inset-0 h-full w-full object-cover object-center"
      >
        <source src="/videos/hero-spa.mp4" type="video/mp4" />
      </video>

      {/* Subtle architectural dark veil for crisp contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#1F1D1A]/50"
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

      {/* Subtle Ambient Video Control */}
      <button
        type="button"
        onClick={togglePlayback}
        aria-label={isPlaying ? "Pause background video" : "Play background video"}
        className="absolute bottom-6 right-5 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#1F1D1A]/55 px-3 py-1.5 text-[11px] font-medium text-[#FAF8F4] backdrop-blur-sm transition hover:bg-[#1F1D1A]/80 sm:bottom-7 sm:right-8"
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

      {/* Subtle Scroll Cue */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 text-[#FAF8F4]/75 transition hover:text-[#FAF8F4]"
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
