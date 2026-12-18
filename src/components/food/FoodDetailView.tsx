"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  Clock,
  Flame,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Star,
  Check,
  Utensils,
} from "lucide-react";
import { useCatalogStore } from "@/store/useCatalogStore";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";
import { useUIStore } from "@/store/useUIStore";
import { AddonOption } from "@/types";
import { formatINR } from "@/lib/utils";
import { DietBadge } from "@/components/ui/DietBadge";
import { FoodCard } from "@/components/food/FoodCard";

export function FoodDetailView({ slug }: { slug: string }) {
  const foods = useCatalogStore((s) => s.foods);
  const reviews = useCatalogStore((s) => s.reviews);
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const wishlistIds = useWishlistStore((s) => s.ids);
  const toggleWishlist = useWishlistStore((s) => s.toggleItem);
  const addToast = useUIStore((s) => s.addToast);

  const food = useMemo(
    () => foods.find((f) => f.slug === slug || f.id === slug),
    [foods, slug]
  );

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedSizeId, setSelectedSizeId] = useState<string>(
    food?.sizes[0]?.id ?? "std"
  );
  const [selectedAddons, setSelectedAddons] = useState<AddonOption[]>([]);
  const [selectedToppings, setSelectedToppings] = useState<AddonOption[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [instructions, setInstructions] = useState("");
  const [addedPulse, setAddedPulse] = useState(false);

  if (!food) {
    return (
      <div className="flex min-h-[75vh] flex-col items-center justify-center bg-[#0B0B0A] px-4 pt-28 text-center">
        <h1 className="font-display text-4xl font-bold text-[#F7F3EC]">
          Dish Not Found
        </h1>
        <p className="mt-3 text-sm text-[#A6A198]">
          This seasonal plate may have rotated off tonight&apos;s menu.
        </p>
        <Link
          href="/menu"
          className="mt-6 rounded-full bg-[#FF6633] px-6 py-3 text-xs font-bold tracking-wider text-[#0B0B0A] uppercase"
        >
          Back to Menu
        </Link>
      </div>
    );
  }

  const gallery = food.gallery.length ? food.gallery : [food.image];
  const selectedSize =
    food.sizes.find((s) => s.id === selectedSizeId) ?? food.sizes[0];
  const addonSum = selectedAddons.reduce((s, a) => s + a.price, 0);
  const toppingSum = selectedToppings.reduce((s, t) => s + t.price, 0);
  const unitPrice = food.price + (selectedSize?.priceDelta ?? 0) + addonSum + toppingSum;
  const totalPrice = unitPrice * quantity;
  const wished = wishlistIds.includes(food.id);

  const relatedDishes = foods
    .filter((f) => f.id !== food.id && (f.category === food.category || f.isSignature))
    .slice(0, 3);

  const dishReviews = reviews.filter(
    (r) => r.foodId === food.id && r.status === "Published"
  );

  const toggleAddon = (opt: AddonOption) => {
    setSelectedAddons((prev) =>
      prev.some((a) => a.id === opt.id)
        ? prev.filter((a) => a.id !== opt.id)
        : [...prev, opt]
    );
  };

  const toggleTopping = (opt: AddonOption) => {
    setSelectedToppings((prev) =>
      prev.some((t) => t.id === opt.id)
        ? prev.filter((t) => t.id !== opt.id)
        : [...prev, opt]
    );
  };

  const handleAddToCart = () => {
    addItem(food, quantity, {
      size: selectedSize,
      addons: selectedAddons,
      toppings: selectedToppings,
      instructions,
    });
    setAddedPulse(true);
    window.setTimeout(() => setAddedPulse(false), 1200);
    addToast({
      title: "Added to Tasting Box",
      description: `${quantity} × ${food.name} (${formatINR(totalPrice)})`,
      variant: "success",
    });
    openCart();
  };

  return (
    <div className="min-h-screen bg-[#0B0B0A] pb-24 pt-24 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-8 flex items-center justify-between">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 text-xs font-medium tracking-wider text-[#A6A198] uppercase transition hover:text-[#FF6633]"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Menu
          </Link>
          <span className="font-mono text-[11px] tracking-[0.2em] text-[#A6A198] uppercase">
            {food.categoryLabel} / {food.prepTime}
          </span>
        </div>

        {/* Main Product Grid */}
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Gallery */}
          <div className="lg:col-span-6">
            <div className="sticky top-24 space-y-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#F7F3EC]/12 bg-[#151513]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={gallery[activeImageIdx]}
                    src={gallery[activeImageIdx] ?? food.image}
                    alt={food.name}
                    initial={{ opacity: 0.4, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.4 }}
                    transition={{ duration: 0.4 }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>

                <button
                  type="button"
                  onClick={() => {
                    const added = toggleWishlist(food.id);
                    addToast({
                      title: added ? "Saved to Wishlist" : "Removed from Wishlist",
                      description: food.name,
                      variant: "info",
                    });
                  }}
                  aria-label="Toggle wishlist"
                  className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-[#F7F3EC]/15 bg-[#0B0B0A]/80 text-[#F7F3EC] backdrop-blur-md transition hover:border-[#FF6633]"
                >
                  <Heart
                    className={`h-5 w-5 ${
                      wished ? "fill-[#FF6633] text-[#FF6633]" : ""
                    }`}
                  />
                </button>
              </div>

              {gallery.length > 1 && (
                <div className="flex gap-3">
                  {gallery.map((imgUrl, idx) => (
                    <button
                      key={`${imgUrl}-${idx}`}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      className={`relative h-20 w-24 overflow-hidden rounded-2xl border transition ${
                        idx === activeImageIdx
                          ? "border-[#FF6633] ring-2 ring-[#FF6633]/30"
                          : "border-[#F7F3EC]/10 opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={imgUrl}
                        alt={`${food.name} view ${idx + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Ingredients & Nutrition Card */}
              <div className="rounded-3xl border border-[#F7F3EC]/10 bg-[#151513] p-6">
                <h3 className="font-mono text-[11px] tracking-[0.2em] text-[#E9A23B] uppercase">
                  Key Ingredients &amp; Provenance
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {food.ingredients.map((ing) => (
                    <span
                      key={ing}
                      className="rounded-full border border-[#F7F3EC]/10 bg-[#1C1B18] px-3.5 py-1.5 text-xs text-[#F7F3EC]/85"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
                {food.allergens.length > 0 && (
                  <p className="mt-4 text-xs text-[#A6A198]">
                    <strong className="text-[#F7F3EC]">Allergens:</strong>{" "}
                    {food.allergens.join(", ")}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Right Customization & Purchase */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3">
              <DietBadge diet={food.diet} />
              <span className="font-mono text-xs tracking-[0.2em] text-[#FF6633] uppercase">
                {food.categoryLabel}
              </span>
              <span className="text-[#F7F3EC]/20">•</span>
              <span className="inline-flex items-center gap-1 font-mono text-xs text-[#E9A23B]">
                <Star className="h-3.5 w-3.5 fill-[#E9A23B]" />
                {food.rating} ({food.reviewsCount} reviews)
              </span>
            </div>

            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-[#F7F3EC] sm:text-5xl">
              {food.name}
            </h1>
            <p className="mt-2 font-serif text-xl italic text-[#E9A23B]">
              {food.subtitle}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#A6A198] sm:text-base">
              {food.description}
            </p>

            {/* Quick specs */}
            <div className="mt-6 grid grid-cols-3 gap-3 rounded-2xl border border-[#F7F3EC]/10 bg-[#151513] p-4">
              <div>
                <span className="flex items-center gap-1 font-mono text-[10px] text-[#A6A198] uppercase">
                  <Clock className="h-3 w-3 text-[#FF6633]" /> Prep Time
                </span>
                <p className="mt-1 text-sm font-semibold text-[#F7F3EC]">
                  {food.prepTime}
                </p>
              </div>
              <div>
                <span className="flex items-center gap-1 font-mono text-[10px] text-[#A6A198] uppercase">
                  <Utensils className="h-3 w-3 text-[#E9A23B]" /> Serving
                </span>
                <p className="mt-1 text-sm font-semibold text-[#F7F3EC]">
                  {food.servingSize}
                </p>
              </div>
              <div>
                <span className="flex items-center gap-1 font-mono text-[10px] text-[#A6A198] uppercase">
                  <Flame className="h-3 w-3 text-[#FF6633]" /> Energy
                </span>
                <p className="mt-1 text-sm font-semibold text-[#F7F3EC]">
                  {food.calories} kcal
                </p>
              </div>
            </div>

            {/* Size Selection */}
            {food.sizes.length > 0 && (
              <div className="mt-8">
                <h2 className="font-mono text-xs tracking-[0.2em] text-[#F7F3EC] uppercase">
                  1. Select Portion Size
                </h2>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {food.sizes.map((size) => {
                    const active = selectedSize?.id === size.id;
                    return (
                      <button
                        key={size.id}
                        type="button"
                        onClick={() => setSelectedSizeId(size.id)}
                        className={`flex items-center justify-between rounded-2xl border p-4 text-left transition ${
                          active
                            ? "border-[#FF6633] bg-[#FF6633]/10"
                            : "border-[#F7F3EC]/10 bg-[#151513] hover:border-[#F7F3EC]/25"
                        }`}
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#F7F3EC]">
                            {size.label}
                          </p>
                          <p className="text-xs text-[#A6A198]">{size.serving}</p>
                        </div>
                        <span className="font-mono text-xs font-semibold text-[#E9A23B]">
                          {size.priceDelta === 0
                            ? "Base"
                            : size.priceDelta > 0
                            ? `+${formatINR(size.priceDelta)}`
                            : `-${formatINR(Math.abs(size.priceDelta))}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Add-ons */}
            {food.addons.length > 0 && (
              <div className="mt-7">
                <h2 className="font-mono text-xs tracking-[0.2em] text-[#F7F3EC] uppercase">
                  2. Culinary Pairings &amp; Add-ons
                </h2>
                <div className="mt-3 space-y-2.5">
                  {food.addons.map((addon) => {
                    const checked = selectedAddons.some((a) => a.id === addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddon(addon)}
                        className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left transition ${
                          checked
                            ? "border-[#FF6633] bg-[#FF6633]/10"
                            : "border-[#F7F3EC]/10 bg-[#151513] hover:border-[#F7F3EC]/25"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex h-5 w-5 items-center justify-center rounded-md border ${
                              checked
                                ? "border-[#FF6633] bg-[#FF6633] text-[#0B0B0A]"
                                : "border-[#F7F3EC]/25"
                            }`}
                          >
                            {checked && <Check className="h-3.5 w-3.5" />}
                          </span>
                          <span className="text-sm text-[#F7F3EC]">{addon.label}</span>
                        </div>
                        <span className="font-mono text-xs text-[#E9A23B]">
                          +{formatINR(addon.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Extra Toppings */}
            {food.toppings.length > 0 && (
              <div className="mt-7">
                <h2 className="font-mono text-xs tracking-[0.2em] text-[#F7F3EC] uppercase">
                  3. Extra Finishes &amp; Toppings
                </h2>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {food.toppings.map((topping) => {
                    const active = selectedToppings.some((t) => t.id === topping.id);
                    return (
                      <button
                        key={topping.id}
                        type="button"
                        onClick={() => toggleTopping(topping)}
                        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition ${
                          active
                            ? "border-[#FF6633] bg-[#FF6633] text-[#0B0B0A]"
                            : "border-[#F7F3EC]/12 bg-[#151513] text-[#F7F3EC]/85 hover:border-[#FF6633]/50"
                        }`}
                      >
                        <span>{topping.label}</span>
                        <span className="font-mono text-[11px] opacity-85">
                          +{formatINR(topping.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Special Instructions */}
            <div className="mt-7">
              <label
                htmlFor="chef-notes"
                className="block font-mono text-xs tracking-[0.2em] text-[#F7F3EC] uppercase"
              >
                Chef&apos;s Note / Allergies
              </label>
              <textarea
                id="chef-notes"
                rows={2}
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                placeholder="e.g., Extra charred crust, dressing on the side, no sesame..."
                className="mt-2.5 w-full rounded-2xl border border-[#F7F3EC]/12 bg-[#151513] px-4 py-3 text-sm text-[#F7F3EC] placeholder:text-[#A6A198] focus:border-[#FF6633] focus:outline-none"
              />
            </div>

            {/* Sticky Add to Cart Action Bar */}
            <div className="mt-8 rounded-3xl border border-[#F7F3EC]/12 bg-[#1C1B18] p-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="block font-mono text-[10px] tracking-[0.2em] text-[#A6A198] uppercase">
                    Live Configured Total
                  </span>
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-3xl font-bold text-[#F7F3EC]">
                      {formatINR(totalPrice)}
                    </span>
                    <span className="font-mono text-xs text-[#A6A198]">
                      ({formatINR(unitPrice)} each)
                    </span>
                  </div>
                </div>

                {/* Quantity */}
                <div className="flex items-center gap-3 rounded-full border border-[#F7F3EC]/15 bg-[#0B0B0A] px-3 py-1.5">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-8 w-8 items-center justify-center rounded-full text-[#A6A198] hover:bg-white/5 hover:text-[#F7F3EC]"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="min-w-6 text-center font-mono text-base font-bold text-[#F7F3EC]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="flex h-8 w-8 items-center justify-center rounded-full text-[#A6A198] hover:bg-white/5 hover:text-[#F7F3EC]"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <motion.button
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={handleAddToCart}
                className="mt-5 flex w-full items-center justify-center gap-2.5 rounded-full bg-[#FF6633] py-4 text-xs font-bold tracking-[0.2em] text-[#0B0B0A] uppercase shadow-[0_0_30px_rgba(255,102,51,0.3)] transition hover:bg-[#ff7a4d]"
              >
                {addedPulse ? (
                  <>
                    <Check className="h-4 w-4" /> Added to Your Box
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" /> Add to Tasting Box —{" "}
                    {formatINR(totalPrice)}
                  </>
                )}
              </motion.button>
            </div>
          </div>
        </div>

        {/* Dish Reviews */}
        {dishReviews.length > 0 && (
          <section className="mt-20 border-t border-[#F7F3EC]/10 pt-14">
            <h2 className="font-display text-2xl font-extrabold text-[#F7F3EC]">
              Guest Tasting Notes
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {dishReviews.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-2xl border border-[#F7F3EC]/10 bg-[#151513] p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[#F7F3EC]">
                      {rev.customerName}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-[#E9A23B]">
                      <Star className="h-3.5 w-3.5 fill-[#E9A23B]" /> {rev.rating}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[#A6A198]">&ldquo;{rev.comment}&rdquo;</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Related Dishes */}
        {relatedDishes.length > 0 && (
          <section className="mt-20 border-t border-[#F7F3EC]/10 pt-14">
            <div className="mb-8 flex items-end justify-between">
              <div>
                <p className="font-mono text-[11px] tracking-[0.22em] text-[#FF6633] uppercase">
                  Pair With
                </p>
                <h2 className="mt-1 font-display text-3xl font-extrabold text-[#F7F3EC]">
                  RELATED PLATES
                </h2>
              </div>
              <Link
                href="/menu"
                className="text-xs font-semibold text-[#E9A23B] hover:underline"
              >
                Full Menu →
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedDishes.map((item, idx) => (
                <FoodCard key={item.id} food={item} index={idx} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
