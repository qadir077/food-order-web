"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  Tag,
  ArrowRight,
  Sparkles,
  ArrowLeft,
} from "lucide-react";
import { computeCartTotals, useCartStore } from "@/store/useCartStore";
import { useCatalogStore } from "@/store/useCatalogStore";
import { useUIStore } from "@/store/useUIStore";
import { formatINR } from "@/lib/utils";
import { DietBadge } from "@/components/ui/DietBadge";

export default function CartPage() {
  const items = useCartStore((s) => s.items);
  const couponCode = useCartStore((s) => s.couponCode);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const applyCoupon = useCartStore((s) => s.applyCoupon);
  const removeCoupon = useCartStore((s) => s.removeCoupon);
  const clearCart = useCartStore((s) => s.clearCart);
  const coupons = useCatalogStore((s) => s.coupons);
  const addToast = useUIStore((s) => s.addToast);

  const [promoInput, setPromoInput] = useState("");
  const totals = computeCartTotals(items, couponCode, coupons);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const res = applyCoupon(promoInput, coupons);
    addToast({
      title: res.ok ? "Coupon Applied" : "Cannot Apply Coupon",
      description: res.message,
      variant: res.ok ? "success" : "error",
    });
    if (res.ok) setPromoInput("");
  };

  return (
    <div className="min-h-screen bg-[#0B0B0A] pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#F7F3EC]/10 pb-8 sm:flex-row sm:items-end">
          <div>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 text-xs font-medium tracking-wider text-[#A6A198] uppercase hover:text-[#FF6633]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Continue Exploring
            </Link>
            <h1 className="mt-3 font-display text-4xl font-extrabold text-[#F7F3EC] sm:text-5xl">
              YOUR TASTING BOX.
            </h1>
          </div>
          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="self-start text-xs font-medium text-[#A6A198] underline hover:text-red-400 sm:self-auto"
            >
              Clear Entire Bag
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="mt-16 rounded-3xl border border-[#F7F3EC]/10 bg-[#151513] px-6 py-20 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#F7F3EC]/10 bg-[#1C1B18] text-[#FF6633]">
              <ShoppingBag className="h-7 w-7" />
            </div>
            <h2 className="mt-5 font-display text-2xl font-bold text-[#F7F3EC]">
              Your Tasting Box is Empty
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#A6A198]">
              Begin with a dry-aged Truffle Smash Burger, wood-fired Neapolitan Margherita, or warm Valrhona Lava Cake.
            </p>
            <Link
              href="/menu"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#FF6633] px-7 py-3.5 text-xs font-bold tracking-wider text-[#0B0B0A] uppercase transition hover:bg-[#ff7a4d]"
            >
              Explore Menu <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {/* Items Column */}
            <div className="space-y-4 lg:col-span-7">
              <AnimatePresence initial={false}>
                {items.map((item) => (
                  <motion.div
                    key={item.cartItemId}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    className="flex flex-col gap-4 rounded-3xl border border-[#F7F3EC]/10 bg-[#151513] p-4 sm:flex-row sm:items-center sm:p-5"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-28 w-full rounded-2xl object-cover sm:h-24 sm:w-24 sm:shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <DietBadge diet={item.diet} />
                          <Link
                            href={`/food/${item.slug}`}
                            className="font-display text-lg font-bold text-[#F7F3EC] hover:text-[#FF6633]"
                          >
                            {item.name}
                          </Link>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.cartItemId)}
                          className="rounded-lg p-1.5 text-[#A6A198] transition hover:bg-white/5 hover:text-red-400"
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <p className="mt-1 text-xs text-[#A6A198]">
                        {[
                          item.customization.size?.label,
                          ...item.customization.addons.map((a) => a.label),
                          ...item.customization.toppings.map((t) => t.label),
                        ]
                          .filter(Boolean)
                          .join(" • ") || "Standard preparation"}
                      </p>
                      {item.customization.instructions && (
                        <p className="mt-1 text-[11px] italic text-[#E9A23B]">
                          Note: &ldquo;{item.customization.instructions}&rdquo;
                        </p>
                      )}

                      <div className="mt-4 flex items-center justify-between">
                        <span className="font-mono text-base font-bold text-[#E9A23B]">
                          {formatINR(item.unitPrice * item.quantity)}
                        </span>
                        <div className="flex items-center gap-3 rounded-full border border-[#F7F3EC]/12 bg-[#0B0B0A] px-3 py-1">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.cartItemId, item.quantity - 1)
                            }
                            aria-label="Decrease quantity"
                            className="text-[#A6A198] hover:text-[#F7F3EC]"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-4 text-center font-mono text-sm font-semibold text-[#F7F3EC]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.cartItemId, item.quantity + 1)
                            }
                            aria-label="Increase quantity"
                            className="text-[#A6A198] hover:text-[#F7F3EC]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Summary Column */}
            <div className="lg:col-span-5">
              <div className="sticky top-28 rounded-3xl border border-[#F7F3EC]/12 bg-[#151513] p-6 sm:p-7">
                <h2 className="font-display text-xl font-bold text-[#F7F3EC]">
                  Order Summary
                </h2>

                <form onSubmit={handleApplyCoupon} className="mt-5 flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A6A198]" />
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="NOIR10 / WELCOME15"
                      className="w-full rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] py-3 pl-10 pr-3 font-mono text-xs text-[#F7F3EC] focus:border-[#FF6633] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-xl bg-[#1C1B18] px-4 text-xs font-semibold text-[#FF6633] ring-1 ring-[#FF6633]/40 transition hover:bg-[#FF6633] hover:text-[#0B0B0A]"
                  >
                    Apply
                  </button>
                </form>

                {couponCode && (
                  <div className="mt-3 flex items-center justify-between rounded-xl bg-[#E9A23B]/10 px-3.5 py-2 text-xs text-[#E9A23B]">
                    <span className="flex items-center gap-1.5 font-mono">
                      <Sparkles className="h-3.5 w-3.5" /> {couponCode} applied
                    </span>
                    <button
                      type="button"
                      onClick={removeCoupon}
                      className="underline hover:text-[#F7F3EC]"
                    >
                      Remove
                    </button>
                  </div>
                )}

                <div className="mt-6 space-y-3 border-t border-[#F7F3EC]/10 pt-5 text-sm text-[#A6A198]">
                  <div className="flex justify-between">
                    <span>Subtotal ({totals.itemCount} items)</span>
                    <span className="font-mono text-[#F7F3EC]">
                      {formatINR(totals.subtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Thermal Courier Delivery</span>
                    <span className="font-mono text-[#F7F3EC]">
                      {totals.deliveryCharge === 0
                        ? "COMPLIMENTARY"
                        : formatINR(totals.deliveryCharge)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>GST (5%)</span>
                    <span className="font-mono text-[#F7F3EC]">
                      {formatINR(totals.tax)}
                    </span>
                  </div>
                  {totals.discount > 0 && (
                    <div className="flex justify-between text-[#E9A23B]">
                      <span>Coupon Discount</span>
                      <span className="font-mono">-{formatINR(totals.discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-[#F7F3EC]/10 pt-4 text-base font-bold text-[#F7F3EC]">
                    <span>Total Payable</span>
                    <span className="font-mono text-xl text-[#FF6633]">
                      {formatINR(totals.total)}
                    </span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#FF6633] py-4 text-xs font-bold tracking-[0.2em] text-[#0B0B0A] uppercase transition hover:bg-[#ff7a4d]"
                >
                  Proceed to Checkout <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
