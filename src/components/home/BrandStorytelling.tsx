"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function BrandStorytelling() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".story-reveal", {
        y: 36,
        opacity: 0,
        stagger: 0.12,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 75%",
          once: true,
        },
      });

      gsap.to(".story-parallax-img", {
        yPercent: -12,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#F7F3EC]/8 bg-[#0B0B0A] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Sticky Left Manifesto */}
          <div className="lg:sticky lg:top-28 lg:col-span-6">
            <p className="story-reveal font-mono text-[11px] tracking-[0.26em] text-[#FF6633] uppercase">
              Our Culinary Philosophy
            </p>
            <h2 className="story-reveal mt-4 font-display text-4xl font-extrabold leading-[0.95] tracking-tight text-[#F7F3EC] sm:text-5xl lg:text-6xl">
              WE DON&apos;T JUST SERVE FOOD.
              <br />
              <span className="font-serif text-5xl font-normal italic text-[#E9A23B] sm:text-6xl">
                We create cravings.
              </span>
            </h2>
            <p className="story-reveal mt-6 max-w-lg text-base leading-relaxed text-[#A6A198]">
              Born inside a late-night experimental test kitchen in Bandra, NOIR treats delivery food with Michelin discipline. Every dough rests 72 hours, every broth simmers overnight, and every insulated box is engineered to keep crunch and sear intact to your table.
            </p>

            {/* Craft Metrics */}
            <div className="story-reveal mt-10 grid grid-cols-3 gap-4 border-y border-[#F7F3EC]/10 py-6">
              <div>
                <p className="font-display text-3xl font-extrabold text-[#FF6633] sm:text-4xl">
                  72H
                </p>
                <p className="mt-1 text-xs text-[#A6A198]">
                  Cold Sourdough Ferment
                </p>
              </div>
              <div>
                <p className="font-display text-3xl font-extrabold text-[#E9A23B] sm:text-4xl">
                  260°C
                </p>
                <p className="mt-1 text-xs text-[#A6A198]">
                  Cast-Iron Sear Crust
                </p>
              </div>
              <div>
                <p className="font-display text-3xl font-extrabold text-[#F7F3EC] sm:text-4xl">
                  28M
                </p>
                <p className="mt-1 text-xs text-[#A6A198]">
                  Thermal Pass Dispatch
                </p>
              </div>
            </div>

            <div className="story-reveal mt-8">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full border border-[#F7F3EC]/20 px-6 py-3 text-xs font-semibold tracking-wider text-[#F7F3EC] uppercase transition hover:border-[#FF6633] hover:text-[#FF6633]"
              >
                Read the NOIR Manifesto <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Right Media Stack */}
          <div className="space-y-6 lg:col-span-6">
            {/* Live Prep Video */}
            <div className="story-reveal relative aspect-[16/11] overflow-hidden rounded-3xl border border-[#F7F3EC]/12 bg-[#151513]">
              <video
                autoPlay
                muted
                loop
                playsInline
                poster="/images/story-kitchen.jpg"
                className="h-full w-full object-cover"
              >
                <source src="/videos/story-cooking.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0A]/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-[0.2em] text-[#E9A23B] uppercase">
                  01 / Open-Flame Atelier
                </span>
                <span className="rounded-full bg-[#FF6633] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#0B0B0A]">
                  LIVE CRAFT
                </span>
              </div>
            </div>

            {/* Parallax Still Frame */}
            <div className="story-reveal grid gap-5 sm:grid-cols-2">
              <div className="overflow-hidden rounded-3xl border border-[#F7F3EC]/10 bg-[#151513]">
                <img
                  src="/images/story-kitchen.jpg"
                  alt="Chef plating with brass tweezers"
                  className="story-parallax-img h-64 w-full scale-110 object-cover"
                />
              </div>
              <div className="flex flex-col justify-between rounded-3xl border border-[#F7F3EC]/10 bg-[#1C1B18] p-6">
                <span className="font-mono text-[10px] tracking-[0.22em] text-[#FF6633] uppercase">
                  Sourcing Standard
                </span>
                <p className="mt-4 font-serif text-2xl italic leading-snug text-[#F7F3EC]">
                  &ldquo;Single-origin Valrhona cocoa, Tellicherry peppercorns, and San Marzano DOP.&rdquo;
                </p>
                <p className="mt-4 text-xs text-[#A6A198]">
                  Zero artificial shortcuts. Zero compromises after midnight.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
