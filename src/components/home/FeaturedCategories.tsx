"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { useCatalogStore } from "@/store/useCatalogStore";

gsap.registerPlugin(ScrollTrigger);

export function FeaturedCategories() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const categories = useCatalogStore((s) => s.categories).filter(
    (c) => c.featuredOnHome
  );

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const getScrollAmount = () =>
        Math.max(0, track.scrollWidth - window.innerWidth + 96);

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getScrollAmount() + 300}`,
          pin: true,
          scrub: 0.9,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, [categories.length]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#F7F3EC]/8 bg-[#0B0B0A] py-20 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-16"
    >
      <div className="mx-auto mb-10 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.26em] text-[#FF6633] uppercase">
              Curated Kitchens
            </p>
            <h2 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-[#F7F3EC] sm:text-5xl lg:text-6xl">
              SEVEN WORLDS OF FLAVOUR.
            </h2>
          </div>
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 self-start rounded-full border border-[#F7F3EC]/15 px-5 py-2.5 text-xs font-semibold tracking-wider text-[#F7F3EC] uppercase transition hover:border-[#FF6633] hover:text-[#FF6633] sm:self-auto"
          >
            All 9 Categories <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Horizontal Track */}
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 sm:px-6 lg:w-max lg:snap-none lg:overflow-visible lg:px-8"
      >
        {categories.map((cat, idx) => (
          <Link
            key={cat.id}
            href={`/menu?category=${cat.slug}`}
            data-cursor="VIEW"
            className="group relative flex h-[430px] w-[82vw] shrink-0 snap-center flex-col justify-between overflow-hidden rounded-3xl border border-[#F7F3EC]/10 bg-[#151513] p-6 transition-colors duration-500 hover:border-[#FF6633]/50 sm:w-[370px] lg:h-[490px] lg:w-[410px]"
          >
            <img
              src={cat.image}
              alt={cat.name}
              className="absolute inset-0 h-full w-full object-cover opacity-70 transition-transform duration-700 ease-out group-hover:scale-110 group-hover:opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0A] via-[#0B0B0A]/35 to-[#0B0B0A]/65" />

            <div className="relative z-10 flex items-center justify-between">
              <span className="font-mono text-[11px] tracking-[0.2em] text-[#E9A23B]">
                {cat.editorialTag}
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F7F3EC]/20 bg-[#0B0B0A]/60 text-[#F7F3EC] backdrop-blur-md transition duration-300 group-hover:border-[#FF6633] group-hover:bg-[#FF6633] group-hover:text-[#0B0B0A]">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>

            <div className="relative z-10">
              <span className="pointer-events-none block font-display text-6xl font-extrabold leading-none text-[#F7F3EC]/10 transition-colors group-hover:text-[#FF6633]/25">
                0{idx + 1}
              </span>
              <h3 className="-mt-3 font-display text-3xl font-extrabold tracking-tight text-[#F7F3EC] transition-colors group-hover:text-[#FF6633]">
                {cat.name}
              </h3>
              <p className="mt-2 line-clamp-2 text-sm text-[#F7F3EC]/75">
                {cat.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
