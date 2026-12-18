"use client";

import Link from "next/link";
import { Heart, ArrowRight, Trash2 } from "lucide-react";
import { useWishlistStore } from "@/store/useWishlistStore";
import { useCatalogStore } from "@/store/useCatalogStore";
import { FoodCard } from "@/components/food/FoodCard";

export default function WishlistPage() {
  const wishlistIds = useWishlistStore((s) => s.ids);
  const clearWishlist = useWishlistStore((s) => s.clearWishlist);
  const foods = useCatalogStore((s) => s.foods);

  const savedFoods = foods.filter((f) => wishlistIds.includes(f.id));

  return (
    <div className="min-h-screen bg-[#0B0B0A] pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#F7F3EC]/10 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.26em] text-[#FF6633] uppercase">
              Saved Cravings
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold text-[#F7F3EC] sm:text-5xl">
              YOUR WISHLIST.
            </h1>
          </div>
          {savedFoods.length > 0 && (
            <button
              type="button"
              onClick={clearWishlist}
              className="inline-flex items-center gap-1.5 self-start text-xs text-[#A6A198] hover:text-red-400 sm:self-auto"
            >
              <Trash2 className="h-3.5 w-3.5" /> Clear Wishlist
            </button>
          )}
        </div>

        {savedFoods.length === 0 ? (
          <div className="mt-16 rounded-3xl border border-[#F7F3EC]/10 bg-[#151513] px-6 py-20 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#F7F3EC]/10 bg-[#1C1B18] text-[#FF6633]">
              <Heart className="h-7 w-7" />
            </div>
            <h2 className="mt-5 font-display text-2xl font-bold text-[#F7F3EC]">
              No Saved Dishes Yet
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#A6A198]">
              Tap the heart icon on any NOIR plate to bookmark it for your next evening tasting.
            </p>
            <Link
              href="/menu"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#FF6633] px-7 py-3.5 text-xs font-bold tracking-wider text-[#0B0B0A] uppercase transition hover:bg-[#ff7a4d]"
            >
              Discover Dishes <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {savedFoods.map((food, idx) => (
              <FoodCard key={food.id} food={food} index={idx} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
