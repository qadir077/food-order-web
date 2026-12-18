"use client";

import { create } from "zustand";
import { ToastMessage } from "@/types";

interface UIState {
  toasts: ToastMessage[];
  introCompleted: boolean;
  searchOpen: boolean;
  addToast: (toast: Omit<ToastMessage, "id">) => void;
  dismissToast: (id: string) => void;
  setIntroCompleted: (done: boolean) => void;
  setSearchOpen: (open: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  toasts: [],
  introCompleted: false,
  searchOpen: false,
  addToast: (toast) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    set((state) => ({
      toasts: [...state.toasts, { ...toast, id }],
    }));
    if (typeof window !== "undefined") {
      window.setTimeout(() => {
        set((state) => ({
          toasts: state.toasts.filter((t) => t.id !== id),
        }));
      }, 3600);
    }
  },
  dismissToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    })),
  setIntroCompleted: (done) => set({ introCompleted: done }),
  setSearchOpen: (open) => set({ searchOpen: open }),
}));
