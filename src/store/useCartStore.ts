"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CartCustomization, CartItem, Coupon, FoodItem } from "@/types";
import { generateCartItemKey } from "@/lib/utils";

interface CartTotals {
  subtotal: number;
  deliveryCharge: number;
  tax: number;
  discount: number;
  total: number;
  itemCount: number;
}

interface CartState {
  items: CartItem[];
  couponCode: string | null;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (
    food: FoodItem,
    quantity?: number,
    customization?: Partial<CartCustomization>
  ) => void;
  removeItem: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  applyCoupon: (code: string, coupons: Coupon[]) => { ok: boolean; message: string };
  removeCoupon: () => void;
  clearCart: () => void;
}

export function computeCartTotals(
  items: CartItem[],
  couponCode: string | null,
  coupons: Coupon[]
): CartTotals {
  const subtotal = items.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0);
  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);
  const deliveryCharge = subtotal === 0 ? 0 : subtotal >= 999 ? 0 : 79;
  const tax = Math.round(subtotal * 0.05);

  let discount = 0;
  if (couponCode && subtotal > 0) {
    const coupon = coupons.find(
      (c) => c.code.toUpperCase() === couponCode.toUpperCase() && c.active
    );
    if (coupon && subtotal >= coupon.minOrder) {
      if (coupon.discountType === "percentage") {
        discount = Math.round((subtotal * coupon.discountValue) / 100);
        if (coupon.maxDiscount) {
          discount = Math.min(discount, coupon.maxDiscount);
        }
      } else {
        discount = coupon.discountValue;
      }
      discount = Math.min(discount, subtotal);
    }
  }

  const total = Math.max(0, subtotal + deliveryCharge + tax - discount);
  return { subtotal, deliveryCharge, tax, discount, total, itemCount };
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      couponCode: null,
      isOpen: false,
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set((s) => ({ isOpen: !s.isOpen })),
      addItem: (food, quantity = 1, customizationInput) => {
        const size = customizationInput?.size ?? food.sizes[0];
        const addons = customizationInput?.addons ?? [];
        const toppings = customizationInput?.toppings ?? [];
        const instructions = customizationInput?.instructions ?? "";

        const addonTotal = addons.reduce((s, a) => s + a.price, 0);
        const toppingTotal = toppings.reduce((s, t) => s + t.price, 0);
        const unitPrice = food.price + (size?.priceDelta ?? 0) + addonTotal + toppingTotal;

        const cartItemId = generateCartItemKey(
          food.id,
          size?.id,
          addons.map((a) => a.id),
          toppings.map((t) => t.id),
          instructions
        );

        set((state) => {
          const existing = state.items.find((i) => i.cartItemId === cartItemId);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.cartItemId === cartItemId
                  ? { ...i, quantity: i.quantity + quantity }
                  : i
              ),
            };
          }
          const newItem: CartItem = {
            cartItemId,
            foodId: food.id,
            slug: food.slug,
            name: food.name,
            image: food.image,
            basePrice: food.price,
            unitPrice,
            quantity,
            diet: food.diet,
            customization: {
              size,
              addons,
              toppings,
              instructions: instructions.trim() || undefined,
            },
          };
          return { items: [...state.items, newItem] };
        });
      },
      removeItem: (cartItemId) =>
        set((state) => ({
          items: state.items.filter((i) => i.cartItemId !== cartItemId),
        })),
      updateQuantity: (cartItemId, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            return {
              items: state.items.filter((i) => i.cartItemId !== cartItemId),
            };
          }
          return {
            items: state.items.map((i) =>
              i.cartItemId === cartItemId ? { ...i, quantity } : i
            ),
          };
        }),
      applyCoupon: (rawCode, coupons) => {
        const code = rawCode.trim().toUpperCase();
        const coupon = coupons.find((c) => c.code.toUpperCase() === code);
        if (!coupon) {
          return { ok: false, message: "Invalid promo code. Try NOIR10 or WELCOME15." };
        }
        if (!coupon.active) {
          return { ok: false, message: "This promo code has expired or is inactive." };
        }
        const subtotal = get().items.reduce(
          (acc, i) => acc + i.unitPrice * i.quantity,
          0
        );
        if (subtotal < coupon.minOrder) {
          return {
            ok: false,
            message: `Minimum order of ₹${coupon.minOrder} required for ${coupon.code}.`,
          };
        }
        set({ couponCode: coupon.code });
        return { ok: true, message: `${coupon.code} applied — ${coupon.title}` };
      },
      removeCoupon: () => set({ couponCode: null }),
      clearCart: () => set({ items: [], couponCode: null }),
    }),
    {
      name: "noir-cart-storage",
      partialize: (state) => ({
        items: state.items,
        couponCode: state.couponCode,
      }),
    }
  )
);
