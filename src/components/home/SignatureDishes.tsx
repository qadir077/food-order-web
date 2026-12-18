"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "motion/react";
import { Star, Plus, ArrowUpRight, Heart, Clock } from "lucide-react";
import { useCatalogStore } from "@/store/useCatalogStore";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";
import { useUIStore } from "@/store/useUIStore";
import { formatINR } from "@/lib/utils";
import { DietBadge } from "@/components/ui/DietBadge";

gsap.registerPlugin(ScrollTrigger);

export function SignatureDishes() {
  const containerRef = useRef<HTMLElement>(null);
  const foods = useCatalogStore((s) => s.foods);
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const wishlistIds = useWishlistStore((s) => s.ids);
  const toggleWishlist = useWishlistStore((s) => s.toggleItem);
  const addToast = useUIStore((s) => s.addToast);

  const signatureDishes = foods.filter((f) => f.isSignature).slice(0, 6);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".sig-row").forEach((row) => {
        const img = row.querySelector(".sig-image-wrap");
        const texts = row.querySelectorAll(".sig-text");

        if (img) {
          gsap.fromTo(
            img,
            { clipPath: "inset(14% 0% 14% 0%)", scale: 1.06, opacity: 0.4 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              scale: 1,
              opacity: 1,
              duration: 1.05,
              ease: "power3.out",
              scrollTrigger: {
                trigger: row,
                start: "top 80%",
                once: true,
              },
            }
          );
        }

        if (texts.length) {
          gsap.from(texts, {
            y: 30,
            opacity: 0,
            stagger: 0.08,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: row,
              start: "top 78%",
              once: true,
            },
          });
        }
      });
    }, el);

    return () => ctx.revert();
  }, [signatureDishes.length]);

  const handleAdd = (food: (typeof signatureDishes)[number]) => {
    addItem(food, 1);
    addToast({
      title: "Added to Tasting Box",
      description: `${food.name} (${formatINR(food.price)})`,
      variant: "success",
    });
    openCart();
  };

  const handleWishlist = (food: (typeof signatureDishes)[number]) => {
    const added = toggleWishlist(food.id);
    addToast({
      title: added ? "Saved to Wishlist" : "Removed from Wishlist",
      description: food.name,
      variant: "info",
    });
  };

  return (
    <section
      id="signature-dishes"
      ref={containerRef}
      className="border-t border-[#F7F3EC]/8 bg-[#0B0B0A] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-16 flex flex-col justify-between gap-6 border-b border-[#F7F3EC]/10 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.26em] text-[#FF6633] uppercase">
              Editorial Tasting Menu
            </p>
            <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#F7F3EC] sm:text-6xl">
              SIGNATURE DISHES.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A6A198] sm:text-base">
            Six culinary obsessions engineered for maximum contrast—blistered crusts, molten centers, and deep umami reductions.
          </p>
        </div>

        {/* Asymmetrical Editorial Rows */}
        <div className="space-y-20 sm:space-y-28">
          {signatureDishes.map((dish, idx) => {
            const reversed = idx % 2 === 1;
            const wished = wishlistIds.includes(dish.id);

            return (
              <article
                key={dish.id}
                className="sig-row grid items-center gap-8 lg:grid-cols-12 lg:gap-14"
              >
                {/* Image Frame */}
                <div
                  className={`relative lg:col-span-7 ${
                    reversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <Link
                    href={`/food/${dish.slug}`}
                    data-cursor="ORDER"
                    className="sig-image-wrap group relative block aspect-[16/11] overflow-hidden rounded-3xl border border-[#F7F3EC]/10 bg-[#151513]"
                  >
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0A]/70 via-transparent to-transparent" />

                    <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-[#F7F3EC]/15 bg-[#0B0B0A]/80 px-3.5 py-1.5 backdrop-blur-md">
                      <span className="font-mono text-[11px] font-semibold text-[#E9A23B]">
                        0{idx + 1} / SIGNATURE
                      </span>
                    </div>

                    <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B0B0A]/80 px-3 py-1 font-mono text-xs text-[#F7F3EC] backdrop-blur-md">
                        <Clock className="h-3.5 w-3.5 text-[#FF6633]" />
                        {dish.prepTime}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#0B0B0A]/80 px-3 py-1 font-mono text-xs text-[#E9A23B] backdrop-blur-md">
                        <Star className="h-3.5 w-3.5 fill-[#E9A23B]" />
                        {dish.rating} ({dish.reviewsCount})
                      </span>
                    </div>
                  </Link>
                </div>

                {/* Editorial Details */}
                <div
                  className={`lg:col-span-5 ${
                    reversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="sig-text flex items-center gap-3">
                    <DietBadge diet={dish.diet} />
                    <span className="font-mono text-xs tracking-[0.2em] text-[#A6A198] uppercase">
                      {dish.categoryLabel} • {dish.servingSize}
                    </span>
                  </div>

                  <h3 className="sig-text mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-[#F7F3EC] sm:text-4xl">
                    <Link
                      href={`/food/${dish.slug}`}
                      className="transition hover:text-[#FF6633]"
                    >
                      {dish.name}
                    </Link>
                  </h3>

                  <p className="sig-text mt-1.5 font-serif text-lg italic text-[#E9A23B]">
                    {dish.subtitle}
                  </p>

                  <p className="sig-text mt-4 text-sm leading-relaxed text-[#A6A198] sm:text-base">
                    {dish.description}
                  </p>

                  {/* Ingredients */}
                  <div className="sig-text mt-5 flex flex-wrap gap-2">
                    {dish.ingredients.slice(0, 4).map((ing) => (
                      <span
                        key={ing}
                        className="rounded-full border border-[#F7F3EC]/10 bg-[#151513] px-3 py-1 text-[11px] text-[#F7F3EC]/80"
                      >
                        {ing}
                      </span>
                    ))}
                  </div>

                  {/* Price & Actions */}
                  <div className="sig-text mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#F7F3EC]/10 pt-6">
                    <div>
                      <span className="block font-mono text-[10px] tracking-[0.2em] text-[#A6A198] uppercase">
                        Atelier Price
                      </span>
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-2xl font-bold text-[#F7F3EC]">
                          {formatINR(dish.price)}
                        </span>
                        {dish.originalPrice && (
                          <span className="font-mono text-sm text-[#A6A198] line-through">
                            {formatINR(dish.originalPrice)}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <motion.button
                        whileTap={{ scale: 0.9 }}
                        type="button"
                        onClick={() => handleWishlist(dish)}
                        aria-label={`Toggle wishlist for ${dish.name}`}
                        className={`flex h-11 w-11 items-center justify-center rounded-full border transition ${
                          wished
                            ? "border-[#FF6633] bg-[#FF6633]/15 text-[#FF6633]"
                            : "border-[#F7F3EC]/15 text-[#A6A198] hover:border-[#F7F3EC]/40 hover:text-[#F7F3EC]"
                        }`}
                      >
                        <Heart
                          className={`h-4 w-4 ${wished ? "fill-[#FF6633]" : ""}`}
                        />
                      </motion.button>

                      <Link
                        href={`/food/${dish.slug}`}
                        className="inline-flex h-11 items-center gap-1.5 rounded-full border border-[#F7F3EC]/15 px-4 text-xs font-semibold tracking-wider text-[#F7F3EC] uppercase transition hover:border-[#E9A23B] hover:text-[#E9A23B]"
                      >
                        Details
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>

                      <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.95 }}
                        type="button"
                        onClick={() => handleAdd(dish)}
                        className="inline-flex h-11 items-center gap-2 rounded-full bg-[#FF6633] px-5 text-xs font-bold tracking-wider text-[#0B0B0A] uppercase transition hover:bg-[#ff7a4d]"
                      >
                        <Plus className="h-4 w-4" />
                        Add
                      </motion.button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
