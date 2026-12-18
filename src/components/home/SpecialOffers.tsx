"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "motion/react";
import { Copy, Check, Sparkles, ArrowRight } from "lucide-react";
import { useCatalogStore } from "@/store/useCatalogStore";
import { useCartStore } from "@/store/useCartStore";
import { useUIStore } from "@/store/useUIStore";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

export function SpecialOffers() {
  const sectionRef = useRef<HTMLElement>(null);
  const coupons = useCatalogStore((s) => s.coupons).filter((c) => c.active);
  const applyCoupon = useCartStore((s) => s.applyCoupon);
  const openCart = useCartStore((s) => s.openCart);
  const addToast = useUIStore((s) => s.addToast);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.to(".offer-marquee", {
        xPercent: -18,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.from(".offer-card", {
        y: 35,
        opacity: 0,
        stagger: 0.1,
        duration: 0.75,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".offer-grid",
          start: "top 82%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const handleCopy = (code: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopiedCode(code);
    const res = applyCoupon(code, coupons);
    addToast({
      title: `Copied ${code}`,
      description: res.ok
        ? "Code copied & automatically applied to your cart."
        : `${res.message} Code copied to clipboard.`,
      variant: "info",
    });
    window.setTimeout(() => setCopiedCode(null), 2200);
  };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#F7F3EC]/8 bg-[#151513] py-24 sm:py-32"
    >
      {/* Background Feast Photography */}
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <img
          src="/images/offer-feast.jpg"
          alt=""
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#151513] via-[#151513]/75 to-[#151513]" />
      </div>

      {/* Moving Typography Strip */}
      <div className="pointer-events-none mb-12 overflow-hidden whitespace-nowrap border-y border-[#F7F3EC]/10 py-3">
        <p className="offer-marquee font-display text-2xl font-extrabold tracking-[0.2em] text-[#E9A23B]/75 uppercase sm:text-3xl">
          NOIR10 • WELCOME15 • MIDNIGHT250 • COMPLIMENTARY DELIVERY ABOVE ₹999 • NOIR10 • WELCOME15 • MIDNIGHT250 •
        </p>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="font-mono text-[11px] tracking-[0.26em] text-[#FF6633] uppercase">
              Curated Privileges
            </p>
            <h2 className="mt-3 font-display text-4xl font-extrabold leading-[0.95] tracking-tight text-[#F7F3EC] sm:text-6xl lg:text-7xl">
              GOOD FOOD.
              <br />
              GREAT MOOD.
              <br />
              <span className="text-[#E9A23B]">BETTER DEALS.</span>
            </h2>
          </div>

          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-2xl border border-[#F7F3EC]/15 bg-[#0B0B0A]/80 p-3 backdrop-blur-md">
              <img
                src="/images/offer-feast.jpg"
                alt="NOIR Evening Feast"
                className="aspect-[16/9] w-full rounded-xl object-cover"
              />
              <div className="mt-3 flex items-center justify-between px-1">
                <span className="font-serif text-base italic text-[#F7F3EC]">
                  Late-Night Tasting Combos
                </span>
                <button
                  type="button"
                  onClick={openCart}
                  className="text-xs font-semibold text-[#FF6633] hover:underline"
                >
                  Open Box →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Offer Cards */}
        <div className="offer-grid mt-12 grid gap-5 md:grid-cols-3">
          {coupons.map((coupon) => {
            const isCopied = copiedCode === coupon.code;
            return (
              <motion.div
                key={coupon.code}
                whileHover={{ y: -5 }}
                className="offer-card group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#F7F3EC]/12 bg-[#1C1B18] p-6 transition hover:border-[#FF6633]/60"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF6633]/15 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-[#FF6633] uppercase">
                      <Sparkles className="h-3 w-3" /> Active Offer
                    </span>
                    <span className="font-mono text-xs text-[#A6A198]">
                      Min ₹{coupon.minOrder}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-extrabold text-[#F7F3EC]">
                    {coupon.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#A6A198]">
                    {coupon.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-dashed border-[#F7F3EC]/15 pt-5">
                  <div className="rounded-xl border border-[#E9A23B]/35 bg-[#0B0B0A] px-3.5 py-2 font-mono text-sm font-bold tracking-widest text-[#E9A23B]">
                    {coupon.code}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(coupon.code)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F3EC] px-4 py-2 text-xs font-bold tracking-wider text-[#0B0B0A] uppercase transition hover:bg-[#FF6633]"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" /> Copy Code
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10 flex justify-end">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#E9A23B] uppercase transition hover:text-[#FF6633]"
          >
            Build Your Box Now <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
