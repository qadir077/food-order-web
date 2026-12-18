"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Star, Plus, Heart, ChefHat, ArrowRight } from "lucide-react";
import { useCatalogStore } from "@/store/useCatalogStore";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";
import { useUIStore } from "@/store/useUIStore";
import { formatINR } from "@/lib/utils";
import { DietBadge } from "@/components/ui/DietBadge";

export function ChefRecommendations() {
  const foods = useCatalogStore((s) => s.foods);
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const wishlistIds = useWishlistStore((s) => s.ids);
  const toggleWishlist = useWishlistStore((s) => s.toggleItem);
  const addToast = useUIStore((s) => s.addToast);

  const recommended = foods.filter((f) => f.isChefRecommended).slice(0, 4);

  return (
    <section className="border-t border-[#F7F3EC]/8 bg-[#151513] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.26em] text-[#E9A23B] uppercase">
              <ChefHat className="h-4 w-4 text-[#FF6633]" />
              Chef&apos;s Pass Selection
            </div>
            <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#F7F3EC] sm:text-5xl">
              CHEF RECOMMENDATIONS.
            </h2>
          </div>

          <Link
            href="/menu?sort=rating"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#FF6633] uppercase hover:underline"
          >
            Explore Top Rated <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {recommended.map((item, idx) => {
            const wished = wishlistIds.includes(item.id);
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -6 }}
                className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#F7F3EC]/10 bg-[#1C1B18] transition hover:border-[#FF6633]/45"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Link href={`/food/${item.slug}`} data-cursor="VIEW">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-108"
                      />
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        const added = toggleWishlist(item.id);
                        addToast({
                          title: added ? "Saved to Wishlist" : "Removed from Wishlist",
                          description: item.name,
                          variant: "info",
                        });
                      }}
                      aria-label="Toggle wishlist"
                      className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#0B0B0A]/75 text-[#F7F3EC] backdrop-blur-md transition hover:text-[#FF6633]"
                    >
                      <Heart
                        className={`h-4 w-4 ${
                          wished ? "fill-[#FF6633] text-[#FF6633]" : ""
                        }`}
                      />
                    </button>
                    <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-[#0B0B0A]/80 px-2.5 py-1 font-mono text-[11px] text-[#E9A23B] backdrop-blur-md">
                      <Star className="h-3 w-3 fill-[#E9A23B]" />
                      {item.rating}
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center gap-2">
                      <DietBadge diet={item.diet} />
                      <span className="font-mono text-[10px] tracking-wider text-[#A6A198] uppercase">
                        {item.categoryLabel}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-xl font-bold text-[#F7F3EC]">
                      <Link
                        href={`/food/${item.slug}`}
                        className="transition hover:text-[#FF6633]"
                      >
                        {item.name}
                      </Link>
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#A6A198]">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[#F7F3EC]/8 px-5 py-4">
                  <span className="font-mono text-base font-bold text-[#F7F3EC]">
                    {formatINR(item.price)}
                  </span>
                  <motion.button
                    whileTap={{ scale: 0.92 }}
                    type="button"
                    onClick={() => {
                      addItem(item, 1);
                      addToast({
                        title: "Added to Tasting Box",
                        description: item.name,
                        variant: "success",
                      });
                      openCart();
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#FF6633] px-4 py-2 text-[11px] font-bold tracking-wider text-[#0B0B0A] uppercase transition hover:bg-[#ff7a4d]"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
