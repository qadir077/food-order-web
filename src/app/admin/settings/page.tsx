"use client";

import { useState } from "react";
import { RotateCcw, Save } from "lucide-react";
import { useCatalogStore } from "@/store/useCatalogStore";
import { useUIStore } from "@/store/useUIStore";

export default function AdminSettingsPage() {
  const resetCatalog = useCatalogStore((s) => s.resetCatalog);
  const addToast = useUIStore((s) => s.addToast);

  const [kitchenName, setKitchenName] = useState("NOIR Flagship — Bandra West");
  const [deliveryFee, setDeliveryFee] = useState("79");
  const [freeThreshold, setFreeThreshold] = useState("999");
  const [openHours, setOpenHours] = useState("11:00 AM – 02:00 AM");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    addToast({
      title: "Atelier Settings Saved",
      description: `${kitchenName} configuration updated.`,
      variant: "success",
    });
  };

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <div>
        <h1 className="font-display text-3xl font-extrabold text-[#F7F3EC]">
          Kitchen Settings
        </h1>
        <p className="mt-1 text-xs text-[#A6A198]">
          Configure storefront parameters and mock catalog data.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="space-y-4 rounded-3xl border border-[#F7F3EC]/10 bg-[#151513] p-6"
      >
        <div>
          <label className="text-xs text-[#A6A198]">Flagship Kitchen Name</label>
          <input
            value={kitchenName}
            onChange={(e) => setKitchenName(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-4 py-2.5 text-sm text-[#F7F3EC]"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs text-[#A6A198]">Standard Delivery Fee (₹)</label>
            <input
              value={deliveryFee}
              onChange={(e) => setDeliveryFee(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-4 py-2.5 text-sm text-[#F7F3EC]"
            />
          </div>
          <div>
            <label className="text-xs text-[#A6A198]">Free Delivery Above (₹)</label>
            <input
              value={freeThreshold}
              onChange={(e) => setFreeThreshold(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-4 py-2.5 text-sm text-[#F7F3EC]"
            />
          </div>
        </div>
        <div>
          <label className="text-xs text-[#A6A198]">Operating Hours</label>
          <input
            value={openHours}
            onChange={(e) => setOpenHours(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-4 py-2.5 text-sm text-[#F7F3EC]"
          />
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-[#FF6633] px-6 py-3 text-xs font-bold text-[#0B0B0A] uppercase"
        >
          <Save className="h-4 w-4" /> Save Settings
        </button>
      </form>

      <div className="rounded-3xl border border-[#E9A23B]/25 bg-[#151513] p-6">
        <h2 className="font-display text-lg font-bold text-[#F7F3EC]">
          Reset Demo Data
        </h2>
        <p className="mt-1 text-xs text-[#A6A198]">
          Restore the default 24 NOIR dishes, categories, coupons, and reviews.
        </p>
        <button
          type="button"
          onClick={() => {
            resetCatalog();
            addToast({
              title: "Demo Catalog Restored",
              variant: "info",
            });
          }}
          className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#E9A23B]/40 px-5 py-2.5 text-xs font-semibold text-[#E9A23B] hover:bg-[#E9A23B] hover:text-[#0B0B0A]"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset Catalog
        </button>
      </div>
    </div>
  );
}
