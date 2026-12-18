"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Address, UserProfile } from "@/types";
import { DEFAULT_ADDRESSES, DEFAULT_USER } from "@/data/users";

interface AuthState {
  user: UserProfile | null;
  isAuthenticated: boolean;
  addresses: Address[];
  selectedAddressId: string | null;
  login: (email: string, name?: string) => void;
  register: (payload: { fullName: string; email: string; phone: string }) => void;
  loginWithGoogle: () => void;
  logout: () => void;
  updateProfile: (payload: { fullName: string; email: string; phone: string }) => void;
  addAddress: (address: Omit<Address, "id">) => Address;
  updateAddress: (id: string, address: Partial<Address>) => void;
  deleteAddress: (id: string) => void;
  selectAddress: (id: string) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: DEFAULT_USER,
      isAuthenticated: true,
      addresses: DEFAULT_ADDRESSES,
      selectedAddressId: DEFAULT_ADDRESSES[0]?.id ?? null,

      login: (email, name) => {
        const current = get().user;
        set({
          isAuthenticated: true,
          user: {
            id: current?.id ?? "usr-1",
            fullName:
              name ??
              (email === DEFAULT_USER.email
                ? DEFAULT_USER.fullName
                : email
                    .split("@")[0]
                    .replace(/[._-]/g, " ")
                    .replace(/\b\w/g, (l) => l.toUpperCase())),
            email,
            phone: current?.phone ?? "+91 98204 51920",
            role: email.includes("admin") ? "admin" : "customer",
            joinedAt: current?.joinedAt ?? "2025-09-14",
            ordersCount: current?.ordersCount ?? 5,
            totalSpent: current?.totalSpent ?? 14280,
            status: "VIP",
          },
        });
      },

      register: ({ fullName, email, phone }) => {
        set({
          isAuthenticated: true,
          user: {
            id: `usr-${Date.now()}`,
            fullName,
            email,
            phone,
            role: "customer",
            joinedAt: new Date().toISOString().slice(0, 10),
            ordersCount: 0,
            totalSpent: 0,
            status: "Active",
          },
        });
      },

      loginWithGoogle: () => {
        set({
          isAuthenticated: true,
          user: {
            ...DEFAULT_USER,
            fullName: "Aarav Mehta",
            email: "aarav.mehta@gmail.com",
          },
        });
      },

      logout: () => set({ isAuthenticated: false, user: null }),

      updateProfile: ({ fullName, email, phone }) =>
        set((state) => ({
          user: state.user
            ? { ...state.user, fullName, email, phone }
            : null,
        })),

      addAddress: (payload) => {
        const newAddr: Address = {
          ...payload,
          id: `addr-${Date.now()}`,
        };
        set((state) => {
          const list = payload.isDefault
            ? state.addresses.map((a) => ({ ...a, isDefault: false }))
            : state.addresses;
          return {
            addresses: [...list, newAddr],
            selectedAddressId: newAddr.id,
          };
        });
        return newAddr;
      },

      updateAddress: (id, payload) =>
        set((state) => ({
          addresses: state.addresses.map((addr) => {
            if (addr.id === id) return { ...addr, ...payload };
            if (payload.isDefault) return { ...addr, isDefault: false };
            return addr;
          }),
        })),

      deleteAddress: (id) =>
        set((state) => {
          const filtered = state.addresses.filter((a) => a.id !== id);
          return {
            addresses: filtered,
            selectedAddressId:
              state.selectedAddressId === id
                ? filtered[0]?.id ?? null
                : state.selectedAddressId,
          };
        }),

      selectAddress: (id) => set({ selectedAddressId: id }),
    }),
    {
      name: "noir-auth-storage",
    }
  )
);
