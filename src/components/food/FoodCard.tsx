"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Heart, Plus, Star, Clock, Sparkles } from "lucide-react";
import { FoodItem } from "@/types";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";
import { useUIStore } from "@/store/useUIStore";
import { formatINR } from "@/lib/utils";
import { DietBadge } from "@/components/ui/DietBadge";

export function FoodCard({ food, index = 0 }: { food: FoodItem; index?: number }) {
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const wishlistIds = useWishlistStore((s) => s.ids);
  const toggleWishlist = useWishlistStore((s) => s.toggleItem);
  const addToast = useUIStore((s) => s.addToast);

  const wished = wishlistIds.includes(food.id);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.25) }}
      whileHover={{ y: -5 }}
      className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#F7F3EC]/10 bg-[#1C1B18] transition hover:border-[#FF6633]/45"
    >
      <div>
        <div className="relative aspect-[16/11] overflow-hidden bg-[#151513]">
          <Link href={`/food/${food.slug}`} data-cursor="VIEW">
            <img
              src={food.image}
              alt={food.name}
              className="h-full w-full object-cover transition duration-700 group-hover:scale-108"
            />
          </Link>

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0A]/80 via-transparent to-transparent" />

          {/* Top tags */}
          <div className="absolute left-3.5 top-3.5 flex items-center gap-1.5">
            {food.isSignature && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FF6633] px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-[#0B0B0A] uppercase">
                <Sparkles className="h-3 w-3" /> Signature
              </span>
            )}
          </div>

          <motion.button
            whileTap={{ scale: 0.82 }}
            type="button"
            onClick={() => {
              const added = toggleWishlist(food.id);
              addToast({
                title: added ? "Saved to Wishlist" : "Removed from Wishlist",
                description: food.name,
                variant: "info",
              });
            }}
            aria-label={`Toggle wishlist for ${food.name}`}
            className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-[#F7F3EC]/15 bg-[#0B0B0A]/75 text-[#F7F3EC] backdrop-blur-md transition hover:border-[#FF6633]"
          >
            <Heart
              className={`h-4 w-4 transition ${
                wished ? "scale-110 fill-[#FF6633] text-[#FF6633]" : ""
              }`}
            />
          </motion.button>

          <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#0B0B0A]/80 px-2.5 py-1 font-mono text-[11px] text-[#F7F3EC] backdrop-blur-md">
              <Clock className="h-3 w-3 text-[#FF6633]" />
              {food.prepTime}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#0B0B0A]/80 px-2.5 py-1 font-mono text-[11px] text-[#E9A23B] backdrop-blur-md">
              <Star className="h-3 w-3 fill-[#E9A23B]" />
              {food.rating}
            </span>
          </div>
        </div>

        <div className="p-5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <DietBadge diet={food.diet} />
              <span className="font-mono text-[10px] tracking-[0.18em] text-[#A6A198] uppercase">
                {food.categoryLabel}
              </span>
            </div>
            <span className="font-mono text-[10px] text-[#A6A198]">
              {food.calories} kcal
            </span>
          </div>

          <h3 className="mt-2.5 font-display text-xl font-bold leading-snug text-[#F7F3EC]">
            <Link
              href={`/food/${food.slug}`}
              className="transition hover:text-[#FF6633]"
            >
              {food.name}
            </Link>
          </h3>

          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#A6A198]">
            {food.description}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#F7F3EC]/8 px-5 py-4">
        <div className="flex items-baseline gap-2">
          <span className="font-mono text-lg font-bold text-[#F7F3EC]">
            {formatINR(food.price)}
          </span>
          {food.originalPrice && (
            <span className="font-mono text-xs text-[#A6A198] line-through">
              {formatINR(food.originalPrice)}
            </span>
          )}
        </div>

        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.94 }}
          type="button"
          onClick={() => {
            addItem(food, 1);
            addToast({
              title: "Added to Tasting Box",
              description: `${food.name} • ${formatINR(food.price)}`,
              variant: "success",
            });
            openCart();
          }}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#FF6633] px-4 py-2 text-[11px] font-bold tracking-wider text-[#0B0B0A] uppercase transition hover:bg-[#ff7a4d]"
        >
          <Plus className="h-3.5 w-3.5" /> Add
        </motion.button>
      </div>
    </motion.article>
  );
}
