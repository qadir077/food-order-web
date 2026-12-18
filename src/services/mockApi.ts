/**
 * NOIR API Service Layer
 * ---------------------------------------------------------------------------
 * Centralized service boundary so the frontend can be connected to a real
 * backend (REST / tRPC / GraphQL) without refactoring UI components or stores.
 * Swap the mock implementations below with `fetch(...)` calls when ready.
 */

import { Coupon, FoodItem, Order, UserProfile } from "@/types";

const SIMULATED_LATENCY_MS = 450;

const delay = (ms = SIMULATED_LATENCY_MS) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const noirApi = {
  auth: {
    async login(email: string, password: string): Promise<{ ok: boolean; user?: Partial<UserProfile>; error?: string }> {
      await delay();
      if (!email || password.length < 6) {
        return { ok: false, error: "Invalid email or password." };
      }
      return {
        ok: true,
        user: { email },
      };
    },

    async register(payload: {
      fullName: string;
      email: string;
      phone: string;
      password: string;
    }): Promise<{ ok: boolean; error?: string }> {
      await delay(600);
      if (!payload.email.includes("@")) {
        return { ok: false, error: "Email format invalid." };
      }
      return { ok: true };
    },

    async requestPasswordReset(email: string): Promise<{ ok: boolean; message: string }> {
      await delay(500);
      return {
        ok: true,
        message: `Reset link dispatched to ${email}. Check your inbox.`,
      };
    },

    async resetPassword(): Promise<{ ok: boolean; message: string }> {
      await delay(550);
      return {
        ok: true,
        message: "Password updated successfully. You may now sign in.",
      };
    },

    async changePassword(currentPassword: string): Promise<{ ok: boolean; message: string }> {
      await delay(450);
      if (currentPassword.length < 6) {
        return { ok: false, message: "Current password is incorrect." };
      }
      return { ok: true, message: "Your NOIR password has been updated." };
    },
  },

  newsletter: {
    async subscribe(email: string): Promise<{ ok: boolean; message: string }> {
      await delay(650);
      if (email.toLowerCase().includes("fail") || email.toLowerCase().includes("error")) {
        return {
          ok: false,
          message: "Subscription service temporarily busy. Please try again.",
        };
      }
      return {
        ok: true,
        message: "Welcome to the NOIR Inner Circle. Your private code WELCOME15 awaits.",
      };
    },
  },

  contact: {
    async submitInquiry(payload: {
      name: string;
      email: string;
      subject: string;
      message: string;
    }): Promise<{ ok: boolean; ticketId: string }> {
      await delay(600);
      void payload;
      return {
        ok: true,
        ticketId: `NR-INQ-${Math.floor(1000 + Math.random() * 8999)}`,
      };
    },
  },

  catalog: {
    async fetchFoods(foods: FoodItem[]): Promise<FoodItem[]> {
      await delay(150);
      return foods;
    },
    async validateCoupon(code: string, coupons: Coupon[]): Promise<Coupon | null> {
      await delay(200);
      return (
        coupons.find(
          (c) => c.code.toUpperCase() === code.trim().toUpperCase() && c.active
        ) ?? null
      );
    },
  },

  orders: {
    async submitOrder(order: Order): Promise<{ ok: boolean; order: Order }> {
      await delay(700);
      return { ok: true, order };
    },
  },
};
