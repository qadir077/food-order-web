"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Category, Coupon, FoodItem, ReviewItem, UserProfile } from "@/types";
import { INITIAL_FOODS } from "@/data/foods";
import { INITIAL_CATEGORIES } from "@/data/categories";
import { INITIAL_COUPONS } from "@/data/coupons";
import { INITIAL_REVIEWS } from "@/data/reviews";
import { INITIAL_USERS } from "@/data/users";

interface CatalogState {
  foods: FoodItem[];
  categories: Category[];
  coupons: Coupon[];
  reviews: ReviewItem[];
  users: UserProfile[];
  addFood: (food: FoodItem) => void;
  updateFood: (id: string, data: Partial<FoodItem>) => void;
  deleteFood: (id: string) => void;
  addCategory: (cat: Category) => void;
  updateCategory: (id: string, data: Partial<Category>) => void;
  deleteCategory: (id: string) => void;
  addCoupon: (coupon: Coupon) => void;
  toggleCoupon: (code: string) => void;
  deleteCoupon: (code: string) => void;
  updateReviewStatus: (id: string, status: ReviewItem["status"]) => void;
  updateUserStatus: (id: string, status: UserProfile["status"]) => void;
  resetCatalog: () => void;
}

export const useCatalogStore = create<CatalogState>()(
  persist(
    (set) => ({
      foods: INITIAL_FOODS,
      categories: INITIAL_CATEGORIES,
      coupons: INITIAL_COUPONS,
      reviews: INITIAL_REVIEWS,
      users: INITIAL_USERS,

      addFood: (food) =>
        set((state) => ({ foods: [food, ...state.foods] })),

      updateFood: (id, data) =>
        set((state) => ({
          foods: state.foods.map((f) => (f.id === id ? { ...f, ...data } : f)),
        })),

      deleteFood: (id) =>
        set((state) => ({
          foods: state.foods.filter((f) => f.id !== id),
        })),

      addCategory: (cat) =>
        set((state) => ({ categories: [...state.categories, cat] })),

      updateCategory: (id, data) =>
        set((state) => ({
          categories: state.categories.map((c) =>
            c.id === id ? { ...c, ...data } : c
          ),
        })),

      deleteCategory: (id) =>
        set((state) => ({
          categories: state.categories.filter((c) => c.id !== id),
        })),

      addCoupon: (coupon) =>
        set((state) => ({ coupons: [coupon, ...state.coupons] })),

      toggleCoupon: (code) =>
        set((state) => ({
          coupons: state.coupons.map((c) =>
            c.code === code ? { ...c, active: !c.active } : c
          ),
        })),

      deleteCoupon: (code) =>
        set((state) => ({
          coupons: state.coupons.filter((c) => c.code !== code),
        })),

      updateReviewStatus: (id, status) =>
        set((state) => ({
          reviews: state.reviews.map((r) =>
            r.id === id ? { ...r, status } : r
          ),
        })),

      updateUserStatus: (id, status) =>
        set((state) => ({
          users: state.users.map((u) =>
            u.id === id ? { ...u, status } : u
          ),
        })),

      resetCatalog: () =>
        set({
          foods: INITIAL_FOODS,
          categories: INITIAL_CATEGORIES,
          coupons: INITIAL_COUPONS,
          reviews: INITIAL_REVIEWS,
          users: INITIAL_USERS,
        }),
    }),
    {
      name: "noir-catalog-storage",
    }
  )
);
