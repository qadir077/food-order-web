"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  Tag,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { computeCartTotals, useCartStore } from "@/store/useCartStore";
import { useCatalogStore } from "@/store/useCatalogStore";
import { useUIStore } from "@/store/useUIStore";
import { formatINR } from "@/lib/utils";
import { DietBadge } from "@/components/ui/DietBadge";

export function CartDrawer() {
  const isOpen = useCartStore((s) => s.isOpen);
  const closeCart = useCartStore((s) => s.closeCart);
  const items = useCartStore((s) => s.items);
  const couponCode = useCartStore((s) => s.couponCode);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const applyCoupon = useCartStore((s) => s.applyCoupon);
  const removeCoupon = useCartStore((s) => s.removeCoupon);
  const coupons = useCatalogStore((s) => s.coupons);
  const addToast = useUIStore((s) => s.addToast);

  const [promoInput, setPromoInput] = useState("");
  const totals = computeCartTotals(items, couponCode, coupons);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const res = applyCoupon(promoInput, coupons);
    addToast({
      title: res.ok ? "Promo Applied" : "Promo Unavailable",
      description: res.message,
      variant: res.ok ? "success" : "error",
    });
    if (res.ok) setPromoInput("");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[80] flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-[#0B0B0A]/75 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#F7F3EC]/12 bg-[#151513] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#F7F3EC]/10 px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FF6633]/15 text-[#FF6633]">
                  <ShoppingBag className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="font-display text-lg font-bold tracking-wide text-[#F7F3EC]">
                    Your Tasting Box
                  </h2>
                  <p className="font-mono text-[11px] text-[#A6A198]">
                    {totals.itemCount} {totals.itemCount === 1 ? "item" : "items"} selected
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close cart drawer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F7F3EC]/10 text-[#A6A198] transition hover:border-[#F7F3EC]/30 hover:text-[#F7F3EC]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[#F7F3EC]/10 bg-[#1C1B18] text-[#A6A198]">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#F7F3EC]">
                    Your box is empty
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-[#A6A198]">
                    Explore dry-aged smash burgers, wood-fired sourdough pies, and warm Valrhona lava cake.
                  </p>
                  <Link
                    href="/menu"
                    onClick={closeCart}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#FF6633] px-6 py-3 text-xs font-semibold tracking-wider text-[#0B0B0A] uppercase transition hover:bg-[#ff7a4d]"
                  >
                    Explore Menu <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Free delivery progress */}
                  <div className="rounded-2xl border border-[#F7F3EC]/8 bg-[#1C1B18] p-3.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#A6A198]">
                        {totals.subtotal >= 999
                          ? "Unlocked complimentary white-glove delivery"
                          : `Add ${formatINR(999 - totals.subtotal)} more for free delivery`}
                      </span>
                      <span className="font-mono text-[#E9A23B]">
                        {Math.min(100, Math.round((totals.subtotal / 999) * 100))}%
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#0B0B0A]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#FF6633] to-[#E9A23B] transition-all duration-500"
                        style={{
                          width: `${Math.min(100, Math.round((totals.subtotal / 999) * 100))}%`,
                        }}
                      />
                    </div>
                  </div>

                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.div
                        key={item.cartItemId}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 30 }}
                        className="flex gap-3.5 rounded-2xl border border-[#F7F3EC]/8 bg-[#1C1B18] p-3"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-20 w-20 shrink-0 rounded-xl object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-1.5">
                              <DietBadge diet={item.diet} />
                              <Link
                                href={`/food/${item.slug}`}
                                onClick={closeCart}
                                className="truncate text-sm font-semibold text-[#F7F3EC] hover:text-[#FF6633]"
                              >
                                {item.name}
                              </Link>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeItem(item.cartItemId)}
                              aria-label={`Remove ${item.name}`}
                              className="text-[#A6A198] transition hover:text-red-400"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <p className="mt-1 line-clamp-1 text-[11px] text-[#A6A198]">
                            {[
                              item.customization.size?.label,
                              ...item.customization.addons.map((a) => a.label),
                              ...item.customization.toppings.map((t) => t.label),
                            ]
                              .filter(Boolean)
                              .join(" • ") || "Standard preparation"}
                          </p>

                          <div className="mt-3 flex items-center justify-between">
                            <span className="font-mono text-sm font-semibold text-[#E9A23B]">
                              {formatINR(item.unitPrice * item.quantity)}
                            </span>
                            <div className="flex items-center gap-2 rounded-full border border-[#F7F3EC]/12 bg-[#0B0B0A] px-2 py-1">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(item.cartItemId, item.quantity - 1)
                                }
                                aria-label="Decrease quantity"
                                className="text-[#A6A198] hover:text-[#F7F3EC]"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="min-w-4 text-center font-mono text-xs font-semibold text-[#F7F3EC]">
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
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-[#F7F3EC]/10 bg-[#0B0B0A]/80 p-6">
                <form onSubmit={handleApplyCoupon} className="mb-4 flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#A6A198]" />
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Code: NOIR10 or WELCOME15"
                      className="w-full rounded-xl border border-[#F7F3EC]/12 bg-[#1C1B18] py-2.5 pl-9 pr-3 font-mono text-xs text-[#F7F3EC] placeholder:text-[#A6A198]/70 focus:border-[#FF6633] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-xl border border-[#FF6633]/50 bg-[#FF6633]/15 px-4 text-xs font-semibold text-[#FF6633] transition hover:bg-[#FF6633] hover:text-[#0B0B0A]"
                  >
                    Apply
                  </button>
                </form>

                {couponCode && (
                  <div className="mb-3 flex items-center justify-between rounded-lg bg-[#E9A23B]/10 px-3 py-1.5 text-xs text-[#E9A23B]">
                    <span className="flex items-center gap-1.5 font-mono">
                      <Sparkles className="h-3.5 w-3.5" /> {couponCode} active
                    </span>
                    <button
                      type="button"
                      onClick={removeCoupon}
                      className="text-[11px] underline hover:text-[#F7F3EC]"
                    >
                      Remove
                    </button>
                  </div>
                )}

                <div className="space-y-1.5 text-xs text-[#A6A198]">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-mono text-[#F7F3EC]">
                      {formatINR(totals.subtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery</span>
                    <span className="font-mono text-[#F7F3EC]">
                      {totals.deliveryCharge === 0
                        ? "COMPLIMENTARY"
                        : formatINR(totals.deliveryCharge)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Taxes (5% GST)</span>
                    <span className="font-mono text-[#F7F3EC]">
                      {formatINR(totals.tax)}
                    </span>
                  </div>
                  {totals.discount > 0 && (
                    <div className="flex justify-between text-[#E9A23B]">
                      <span>Discount ({couponCode})</span>
                      <span className="font-mono">-{formatINR(totals.discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-[#F7F3EC]/10 pt-2.5 text-sm font-semibold text-[#F7F3EC]">
                    <span>Total</span>
                    <span className="font-mono text-base text-[#FF6633]">
                      {formatINR(totals.total)}
                    </span>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <Link
                    href="/cart"
                    onClick={closeCart}
                    className="flex items-center justify-center rounded-full border border-[#F7F3EC]/15 py-3 text-xs font-semibold tracking-wider text-[#F7F3EC] uppercase transition hover:border-[#F7F3EC]/40"
                  >
                    View Bag
                  </Link>
                  <Link
                    href="/checkout"
                    onClick={closeCart}
                    className="flex items-center justify-center gap-1.5 rounded-full bg-[#FF6633] py-3 text-xs font-semibold tracking-wider text-[#0B0B0A] uppercase transition hover:bg-[#ff7a4d]"
                  >
                    Checkout <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
