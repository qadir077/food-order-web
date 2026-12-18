"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useUIStore } from "@/store/useUIStore";
import { useHydrated } from "@/hooks/useHydrated";

export function OpeningIntro() {
  const hydrated = useHydrated();
  const introCompleted = useUIStore((s) => s.introCompleted);
  const setIntroCompleted = useUIStore((s) => s.setIntroCompleted);
  const overlayRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const shouldRender =
    hydrated &&
    !introCompleted &&
    typeof window !== "undefined" &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    window.sessionStorage.getItem("noir-intro-played") !== "1";

  useEffect(() => {
    if (!shouldRender || !overlayRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          window.sessionStorage.setItem("noir-intro-played", "1");
          setIntroCompleted(true);
        },
      });
      tlRef.current = tl;

      tl.from(".intro-char", {
        yPercent: 110,
        opacity: 0,
        stagger: 0.06,
        duration: 0.6,
        ease: "power4.out",
      })
        .from(
          ".intro-tagline",
          {
            opacity: 0,
            y: 12,
            duration: 0.45,
            ease: "power2.out",
          },
          "-=0.25"
        )
        .fromTo(
          ".intro-photo",
          { opacity: 0, scale: 0.85, clipPath: "circle(0% at 50% 50%)" },
          {
            opacity: 1,
            scale: 1,
            clipPath: "circle(50% at 50% 50%)",
            duration: 0.7,
            ease: "power3.inOut",
          },
          "-=0.15"
        )
        .to({}, { duration: 0.35 })
        .to(overlayRef.current, {
          yPercent: -100,
          duration: 0.75,
          ease: "power4.inOut",
        });
    }, overlayRef);

    return () => {
      ctx.revert();
    };
  }, [shouldRender, setIntroCompleted]);

  const handleSkip = () => {
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem("noir-intro-played", "1");
    }
    tlRef.current?.kill();
    setIntroCompleted(true);
  };

  if (!shouldRender) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0B0B0A] px-6 text-center"
    >
      <button
        type="button"
        onClick={handleSkip}
        className="absolute right-6 top-6 rounded-full border border-[#F7F3EC]/15 px-4 py-1.5 font-mono text-[11px] tracking-[0.2em] text-[#A6A198] uppercase transition hover:border-[#FF6633] hover:text-[#F7F3EC]"
      >
        Skip Intro
      </button>

      <div className="relative flex flex-col items-center">
        <div className="intro-photo mb-8 h-32 w-32 overflow-hidden rounded-full border border-[#E9A23B]/40 opacity-0 sm:h-40 sm:w-40">
          <img
            src="/images/hero-poster.jpg"
            alt="NOIR Culinary Prelude"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="overflow-hidden">
          <div className="flex items-center justify-center gap-2 sm:gap-4">
            {["N", "O", "I", "R"].map((char, idx) => (
              <span
                key={idx}
                className="intro-char inline-block font-display text-6xl font-extrabold tracking-[0.18em] text-[#F7F3EC] sm:text-8xl"
              >
                {char}
              </span>
            ))}
          </div>
        </div>

        <p className="intro-tagline mt-4 font-serif text-xl italic tracking-wide text-[#E9A23B] sm:text-2xl">
          Taste Beyond Ordinary.
        </p>
      </div>
    </div>
  );
}
