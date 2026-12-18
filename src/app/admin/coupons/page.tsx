"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Plus, Trash2, Power } from "lucide-react";
import { useCatalogStore } from "@/store/useCatalogStore";
import { useUIStore } from "@/store/useUIStore";
import { adminCouponSchema } from "@/validations";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { Coupon } from "@/types";

type CouponFormValues = z.input<typeof adminCouponSchema>;

export default function AdminCouponsPage() {
  const coupons = useCatalogStore((s) => s.coupons);
  const addCoupon = useCatalogStore((s) => s.addCoupon);
  const toggleCoupon = useCatalogStore((s) => s.toggleCoupon);
  const deleteCoupon = useCatalogStore((s) => s.deleteCoupon);
  const addToast = useUIStore((s) => s.addToast);

  const [showForm, setShowForm] = useState(false);
  const [toDelete, setToDelete] = useState<Coupon | null>(null);

  const { register, handleSubmit, reset } = useForm<CouponFormValues>({
    resolver: zodResolver(adminCouponSchema),
    defaultValues: {
      discountType: "percentage",
      discountValue: 15,
      minOrder: 799,
      expiresAt: "2027-06-30",
      active: true,
    },
  });

  const onSubmit = (raw: CouponFormValues) => {
    const parsed = adminCouponSchema.parse(raw);
    addCoupon({
      ...parsed,
      usageCount: 0,
    });
    addToast({
      title: "Coupon Created",
      description: `${parsed.code} is ready for checkout.`,
      variant: "success",
    });
    reset();
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-[#F7F3EC]">
            Promotions &amp; Coupons
          </h1>
          <p className="mt-1 text-xs text-[#A6A198]">
            Create discount privileges and monitor redemption counts.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm((s) => !s)}
          className="inline-flex items-center gap-2 rounded-full bg-[#FF6633] px-5 py-2.5 text-xs font-bold text-[#0B0B0A] uppercase"
        >
          <Plus className="h-4 w-4" /> New Coupon
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid gap-4 rounded-3xl border border-[#F7F3EC]/15 bg-[#1C1B18] p-6 sm:grid-cols-2"
        >
          <input
            {...register("code")}
            placeholder="Code (e.g. NOIR20)"
            className="rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-4 py-2.5 font-mono text-sm text-[#F7F3EC] uppercase"
          />
          <input
            {...register("title")}
            placeholder="Title (e.g. 20% Weekend Treat)"
            className="rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-4 py-2.5 text-sm text-[#F7F3EC]"
          />
          <select
            {...register("discountType")}
            className="rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-4 py-2.5 text-sm text-[#F7F3EC]"
          >
            <option value="percentage">Percentage (%)</option>
            <option value="flat">Flat Amount (₹)</option>
          </select>
          <input
            type="number"
            {...register("discountValue")}
            placeholder="Discount Value"
            className="rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-4 py-2.5 text-sm text-[#F7F3EC]"
          />
          <input
            type="number"
            {...register("minOrder")}
            placeholder="Min Order (INR)"
            className="rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-4 py-2.5 text-sm text-[#F7F3EC]"
          />
          <input
            type="date"
            {...register("expiresAt")}
            className="rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-4 py-2.5 text-sm text-[#F7F3EC]"
          />
          <input
            {...register("description")}
            placeholder="Short terms description"
            className="rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-4 py-2.5 text-sm text-[#F7F3EC] sm:col-span-2"
          />
          <div className="flex justify-end gap-3 sm:col-span-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-full border border-[#F7F3EC]/15 px-5 py-2 text-xs text-[#A6A198]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-full bg-[#FF6633] px-6 py-2 text-xs font-bold text-[#0B0B0A] uppercase"
            >
              Create Coupon
            </button>
          </div>
        </form>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {coupons.map((c) => (
          <div
            key={c.code}
            className="flex flex-col justify-between rounded-3xl border border-[#F7F3EC]/10 bg-[#151513] p-6"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-xl border border-[#E9A23B]/40 bg-[#0B0B0A] px-3 py-1 font-mono text-sm font-bold text-[#E9A23B]">
                  {c.code}
                </span>
                <span
                  className={`rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase ${
                    c.active
                      ? "bg-emerald-500/15 text-emerald-300"
                      : "bg-white/10 text-[#A6A198]"
                  }`}
                >
                  {c.active ? "Active" : "Paused"}
                </span>
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-[#F7F3EC]">
                {c.title}
              </h3>
              <p className="mt-1 text-xs text-[#A6A198]">{c.description}</p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#F7F3EC]/8 pt-4 text-xs text-[#A6A198]">
              <span className="font-mono">{c.usageCount} redemptions</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    toggleCoupon(c.code);
                    addToast({
                      title: c.active ? "Coupon Paused" : "Coupon Activated",
                      description: c.code,
                      variant: "info",
                    });
                  }}
                  className="rounded-lg border border-[#F7F3EC]/12 p-2 hover:text-[#E9A23B]"
                  aria-label={`Toggle ${c.code}`}
                >
                  <Power className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setToDelete(c)}
                  className="rounded-lg border border-[#F7F3EC]/12 p-2 hover:text-red-400"
                  aria-label={`Delete ${c.code}`}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Delete Coupon"
        description={`Delete promo code "${toDelete?.code}"?`}
        onCancel={() => setToDelete(null)}
        onConfirm={() => {
          if (toDelete) {
            deleteCoupon(toDelete.code);
            addToast({ title: "Coupon Deleted", variant: "info" });
          }
          setToDelete(null);
        }}
      />
    </div>
  );
}
