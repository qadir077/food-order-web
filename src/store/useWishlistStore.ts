"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface WishlistState {
  ids: string[];
  toggleItem: (foodId: string) => boolean;
  removeItem: (foodId: string) => void;
  hasItem: (foodId: string) => boolean;
  clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      ids: ["food-1", "food-6"],
      toggleItem: (foodId) => {
        const exists = get().ids.includes(foodId);
        if (exists) {
          set((s) => ({ ids: s.ids.filter((id) => id !== foodId) }));
          return false;
        }
        set((s) => ({ ids: [...s.ids, foodId] }));
        return true;
      },
      removeItem: (foodId) =>
        set((s) => ({ ids: s.ids.filter((id) => id !== foodId) })),
      hasItem: (foodId) => get().ids.includes(foodId),
      clearWishlist: () => set({ ids: [] }),
    }),
    {
      name: "noir-wishlist-storage",
    }
  )
);
