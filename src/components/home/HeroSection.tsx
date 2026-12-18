"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowRight, Flame, Play } from "lucide-react";
import { motion } from "motion/react";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // Initial hero headline stagger
      gsap.from(".hero-line", {
        yPercent: 105,
        opacity: 0,
        stagger: 0.12,
        duration: 1.05,
        ease: "power4.out",
        delay: 0.15,
      });

      gsap.from(".hero-fade", {
        y: 22,
        opacity: 0,
        stagger: 0.1,
        duration: 0.85,
        ease: "power3.out",
        delay: 0.45,
      });

      // Scroll parallax & smooth exit
      gsap.to(videoWrapRef.current, {
        scale: 1.14,
        yPercent: 14,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(contentRef.current, {
        y: -70,
        opacity: 0.15,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "20% top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToDishes = () => {
    const el = document.getElementById("signature-dishes");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#0B0B0A] pb-16 pt-28 sm:pb-24 lg:items-center lg:pb-0"
    >
      {/* Background Video with Slow Zoom & Poster Fallback */}
      <div
        ref={videoWrapRef}
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/images/hero-poster.jpg"
          className="h-full w-full object-cover opacity-65 brightness-[0.82] contrast-[1.08]"
        >
          <source src="/videos/hero-burger.mp4" type="video/mp4" />
        </video>
        {/* Cinematic vignette overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0A] via-[#0B0B0A]/65 to-[#0B0B0A]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0A] via-transparent to-[#0B0B0A]/75" />
      </div>

      {/* Main Content */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-9">
            <div className="hero-fade mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#F7F3EC]/15 bg-[#151513]/75 px-4 py-1.5 backdrop-blur-md">
              <Flame className="h-3.5 w-3.5 text-[#FF6633]" />
              <span className="font-mono text-[10px] font-medium tracking-[0.26em] text-[#F7F3EC] uppercase sm:text-[11px]">
                A New Way To Experience Food
              </span>
            </div>

            <h1 className="font-display text-[13.5vw] font-extrabold leading-[0.88] tracking-[-0.03em] text-[#F7F3EC] uppercase sm:text-7xl md:text-8xl lg:text-[6.8rem]">
              <span className="block overflow-hidden">
                <span className="hero-line block">CRAVINGS</span>
              </span>
              <span className="block overflow-hidden">
                <span className="hero-line block text-[#FF6633]">DESERVE</span>
              </span>
              <span className="block overflow-hidden">
                <span className="hero-line block">BETTER.</span>
              </span>
            </h1>

            <p className="hero-fade mt-6 max-w-xl text-base leading-relaxed text-[#F7F3EC]/80 sm:text-lg">
              Exceptional flavours. Fresh ingredients. Unforgettable experiences.
              Delivered to your doorstep.
            </p>

            <div className="hero-fade mt-9 flex flex-wrap items-center gap-4">
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/menu"
                  className="inline-flex items-center gap-3 rounded-full bg-[#FF6633] px-7 py-4 text-xs font-bold tracking-[0.18em] text-[#0B0B0A] uppercase shadow-[0_0_35px_rgba(255,102,51,0.35)] transition hover:bg-[#ff7a4d]"
                >
                  Explore Menu
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>

              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <button
                  type="button"
                  onClick={scrollToDishes}
                  className="inline-flex items-center gap-3 rounded-full border border-[#F7F3EC]/25 bg-[#151513]/70 px-7 py-4 text-xs font-bold tracking-[0.18em] text-[#F7F3EC] uppercase backdrop-blur-md transition hover:border-[#E9A23B] hover:text-[#E9A23B]"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Order Now
                </button>
              </motion.div>
            </div>
          </div>

          
        </div>
      </div>

      {/* Decorative background watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 bottom-10 hidden select-none font-serif text-7xl italic text-[#F7F3EC]/[0.05] lg:block"
      >
        Taste Beyond Ordinary
      </div>
    </section>
  );
}
