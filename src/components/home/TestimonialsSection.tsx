"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, []);

  const current = TESTIMONIALS[index];

  const prev = () =>
    setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <section className="border-t border-[#F7F3EC]/8 bg-[#0B0B0A] py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.26em] text-[#FF6633] uppercase">
              Guest Chronicles
            </p>
            <h2 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-[#F7F3EC] sm:text-5xl">
              VOICES AFTER DUSK.
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous review"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F7F3EC]/15 text-[#F7F3EC] transition hover:border-[#FF6633] hover:text-[#FF6633]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next review"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F7F3EC]/15 text-[#F7F3EC] transition hover:border-[#FF6633] hover:text-[#FF6633]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-[#F7F3EC]/10 bg-[#151513] p-8 sm:p-12">
          <Quote className="absolute right-8 top-8 h-14 w-14 text-[#FF6633]/15" />

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
            >
              <div className="flex items-center gap-1 text-[#E9A23B]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-[#E9A23B]" />
                ))}
                <span className="ml-2 font-mono text-xs text-[#A6A198]">
                  {current.rating.toFixed(1)} • Ordered {current.dishOrdered}
                </span>
              </div>

              <blockquote className="mt-6 font-serif text-2xl italic leading-relaxed text-[#F7F3EC] sm:text-3xl">
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              <div className="mt-8 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#FF6633]/40 bg-[#1C1B18] font-display text-sm font-bold text-[#FF6633]">
                  {current.avatarInitials}
                </div>
                <div>
                  <p className="font-semibold text-[#F7F3EC]">{current.name}</p>
                  <p className="text-xs text-[#A6A198]">
                    {current.role} — {current.location}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex gap-2">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Select review ${i + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? "w-8 bg-[#FF6633]" : "w-2 bg-[#F7F3EC]/20"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
