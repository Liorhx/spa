"use client";

import { useMemo, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, PenLine, Quote, Star } from "lucide-react";
import { TESTIMONIALS, TREATMENTS, Testimonial } from "@/data/spaConfig";
import { FadeIn, SectionHeading } from "./MotionPrimitives";

const FILTER_OPTIONS = ["All", ...TREATMENTS.map((t) => t.name)];

export default function TestimonialsSection() {
  const [reviews, setReviews] = useState<Testimonial[]>(TESTIMONIALS);
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState("");
  const [treatment, setTreatment] = useState(TREATMENTS[0].name);
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState("");
  const [formError, setFormError] = useState("");
  const [thankYou, setThankYou] = useState(false);

  const filteredReviews = useMemo(() => {
    if (activeFilter === "All") return reviews;
    return reviews.filter((r) => r.treatment === activeFilter);
  }, [reviews, activeFilter]);

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return "4.9";
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / reviews.length).toFixed(1);
  }, [reviews]);

  const handleReviewSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || name.trim().length < 2) {
      setFormError("Please enter your name.");
      return;
    }
    if (!quote.trim() || quote.trim().length < 12) {
      setFormError("Please share a brief note about your experience (at least 12 characters).");
      return;
    }

    const newReview: Testimonial = {
      id: `guest-${Date.now()}`,
      name: name.trim(),
      role: "Sanctuary Guest",
      treatment,
      dateLabel: "Just now",
      quote: quote.trim(),
      rating,
      verified: true,
    };

    setReviews((prev) => [newReview, ...prev]);
    setActiveFilter("All");
    setName("");
    setQuote("");
    setRating(5);
    setFormError("");
    setShowForm(false);
    setThankYou(true);
  };

  return (
    <section
      id="reviews"
      className="scroll-mt-20 border-b border-[#E5DED2] bg-[#F2EDE4]/55 py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Guest Reviews"
          title="Words From Our Sanctuary Guests"
          subtitle="Verified reflections from guests who made restorative stillness part of their routine."
        />

        {/* Overall Rating Strip + Leave a Review CTA */}
        <FadeIn className="mt-6 sm:mt-10">
          <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#E5DED2] bg-white px-5 py-4 shadow-xs sm:flex-row sm:gap-6 sm:px-8 sm:py-5">
            <div className="flex flex-wrap items-center justify-center gap-4 sm:justify-start">
              <div className="flex items-baseline gap-1.5">
                <span className="font-serif text-4xl font-semibold text-[#1F1D1A]">
                  {averageRating}
                </span>
                <span className="text-xs text-[#8B7355]">/ 5.0</span>
              </div>

              <div className="h-8 w-px bg-[#E5DED2] hidden sm:block" />

              <div>
                <div className="flex items-center gap-1 text-[#B89B6A]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-[#B89B6A] text-[#B89B6A]"
                    />
                  ))}
                </div>
                <p className="mt-1 text-xs text-[#5E5850]">
                  Based on <strong className="text-[#1F1D1A]">320+</strong> verified spa
                  visits
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setShowForm((prev) => !prev);
                setThankYou(false);
              }}
              className="inline-flex items-center gap-2 rounded-full border border-[#1F1D1A] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#1F1D1A] transition hover:bg-[#1F1D1A] hover:text-[#FAF8F4]"
            >
              <PenLine className="h-3.5 w-3.5" />
              <span>{showForm ? "Close Form" : "Write a Review"}</span>
            </button>
          </div>
        </FadeIn>

        {/* Thank You Feedback */}
        {thankYou && (
          <div className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-[#5E6B5C]/30 bg-[#5E6B5C]/10 px-4 py-3 text-sm text-[#1F1D1A]">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#5E6B5C]" />
            <span>Thank you for sharing your reflection—your review is now live below.</span>
          </div>
        )}

        {/* Expandable Review Submission Form */}
        <AnimatePresence>
          {showForm && (
            <motion.form
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              onSubmit={handleReviewSubmit}
              className="mt-5 overflow-hidden rounded-2xl border border-[#E5DED2] bg-white p-6 shadow-sm sm:p-8"
            >
              <h3 className="font-serif text-2xl font-medium text-[#1F1D1A]">
                Share Your Sanctuary Experience
              </h3>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="review-name"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#4A453F]"
                  >
                    Your Name *
                  </label>
                  <input
                    id="review-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="E.g., Priya Sharma"
                    className="mt-1.5 w-full rounded-xl border border-[#E5DED2] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1F1D1A] focus:border-[#B89B6A] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="review-treatment"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#4A453F]"
                  >
                    Treatment Experienced
                  </label>
                  <select
                    id="review-treatment"
                    value={treatment}
                    onChange={(e) => setTreatment(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#E5DED2] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1F1D1A] focus:border-[#B89B6A] focus:bg-white focus:outline-none"
                  >
                    {TREATMENTS.map((t) => (
                      <option key={t.id} value={t.name}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#4A453F]">
                    Your Rating
                  </span>
                  <div className="mt-2 flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((starVal) => (
                      <button
                        key={starVal}
                        type="button"
                        onClick={() => setRating(starVal)}
                        aria-label={`Rate ${starVal} stars`}
                        className="p-0.5 transition hover:scale-110"
                      >
                        <Star
                          className={`h-5 w-5 ${
                            starVal <= rating
                              ? "fill-[#B89B6A] text-[#B89B6A]"
                              : "text-[#D4CBB8]"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="review-quote"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#4A453F]"
                >
                  Your Reflection *
                </label>
                <textarea
                  id="review-quote"
                  rows={3}
                  value={quote}
                  onChange={(e) => setQuote(e.target.value)}
                  placeholder="How did your suite, therapist, and ritual feel?"
                  className="mt-1.5 w-full rounded-xl border border-[#E5DED2] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1F1D1A] focus:border-[#B89B6A] focus:bg-white focus:outline-none"
                />
              </div>

              {formError && (
                <p className="mt-2 text-xs text-red-700">{formError}</p>
              )}

              <div className="mt-4 flex justify-end">
                <button
                  type="submit"
                  className="rounded-full bg-[#1F1D1A] px-7 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF8F4] transition hover:bg-[#5E6B5C]"
                >
                  Publish Review
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        {/* Treatment Filter Pills */}
        <div className="mt-5 flex flex-nowrap items-center justify-start gap-2 overflow-x-auto pb-1 sm:mt-7 sm:flex-wrap sm:justify-center sm:overflow-visible sm:pb-0">
          {FILTER_OPTIONS.map((option) => {
            const active = activeFilter === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setActiveFilter(option)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition sm:px-4 ${
                  active
                    ? "bg-[#1F1D1A] text-[#FAF8F4]"
                    : "border border-[#E5DED2] bg-white text-[#5E5850] hover:border-[#B89B6A] hover:text-[#1F1D1A]"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>

        {/* Review Cards */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-9 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredReviews.map((item, idx) => (
            <FadeIn key={item.id} delay={idx * 0.05}>
              <blockquote className="flex h-full flex-col justify-between rounded-2xl border border-[#E5DED2] bg-white p-5 shadow-xs sm:p-7">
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
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-[#1F1D1A]">
                      {item.name}
                    </p>
                    {item.verified && (
                      <span className="rounded-full bg-[#F2EDE4] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#5E6B5C]">
                        Verified Guest
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-[#8B7355]">
                    {item.treatment} • {item.dateLabel}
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
