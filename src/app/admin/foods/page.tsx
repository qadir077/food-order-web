"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Plus, Search, Pencil, Trash2, Star } from "lucide-react";
import { useCatalogStore } from "@/store/useCatalogStore";
import { useUIStore } from "@/store/useUIStore";
import { formatINR } from "@/lib/utils";
import { DietBadge } from "@/components/ui/DietBadge";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { FoodItem } from "@/types";

export default function AdminFoodsPage() {
  const foods = useCatalogStore((s) => s.foods);
  const categories = useCatalogStore((s) => s.categories);
  const deleteFood = useCatalogStore((s) => s.deleteFood);
  const addToast = useUIStore((s) => s.addToast);

  const [query, setQuery] = useState("");
  const [catFilter, setCatFilter] = useState("all");
  const [toDelete, setToDelete] = useState<FoodItem | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return foods.filter((f) => {
      if (catFilter !== "all" && f.category !== catFilter) return false;
      if (q && !f.name.toLowerCase().includes(q) && !f.categoryLabel.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [foods, query, catFilter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-[#F7F3EC]">
            Menu Catalog ({foods.length})
          </h1>
          <p className="mt-1 text-xs text-[#A6A198]">
            Create, edit, or remove dishes across all NOIR kitchens.
          </p>
        </div>
        <Link
          href="/admin/foods/new"
          className="inline-flex items-center gap-2 rounded-full bg-[#FF6633] px-5 py-2.5 text-xs font-bold tracking-wider text-[#0B0B0A] uppercase"
        >
          <Plus className="h-4 w-4" /> Add Dish
        </Link>
      </div>

      <div className="flex flex-wrap gap-3 rounded-2xl border border-[#F7F3EC]/10 bg-[#151513] p-4">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A6A198]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search dish name..."
            className="w-full rounded-xl border border-[#F7F3EC]/10 bg-[#0B0B0A] py-2.5 pl-9 pr-3 text-xs text-[#F7F3EC]"
          />
        </div>
        <select
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value)}
          className="rounded-xl border border-[#F7F3EC]/10 bg-[#0B0B0A] px-3.5 py-2.5 text-xs text-[#F7F3EC]"
        >
          <option value="all">All Categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div className="overflow-hidden rounded-3xl border border-[#F7F3EC]/10 bg-[#151513]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#F7F3EC]/10 font-mono text-[10px] tracking-wider text-[#A6A198] uppercase">
                <th className="p-4">Dish</th>
                <th className="p-4">Category</th>
                <th className="p-4">Diet</th>
                <th className="p-4">Price</th>
                <th className="p-4">Rating</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F7F3EC]/8">
              {filtered.map((food) => (
                <tr key={food.id} className="hover:bg-white/[0.02]">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={food.image}
                        alt={food.name}
                        className="h-11 w-11 rounded-xl object-cover"
                      />
                      <div>
                        <p className="font-semibold text-[#F7F3EC]">{food.name}</p>
                        <p className="text-[11px] text-[#A6A198]">{food.prepTime}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-[#A6A198]">{food.categoryLabel}</td>
                  <td className="p-4">
                    <DietBadge diet={food.diet} />
                  </td>
                  <td className="p-4 font-mono font-semibold text-[#E9A23B]">
                    {formatINR(food.price)}
                  </td>
                  <td className="p-4">
                    <span className="inline-flex items-center gap-1 font-mono text-[#F7F3EC]">
                      <Star className="h-3 w-3 fill-[#E9A23B] text-[#E9A23B]" />
                      {food.rating}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <div className="inline-flex items-center gap-2">
                      <Link
                        href={`/admin/foods/${food.id}/edit`}
                        className="rounded-lg border border-[#F7F3EC]/12 p-2 text-[#A6A198] hover:border-[#FF6633] hover:text-[#FF6633]"
                        aria-label={`Edit ${food.name}`}
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => setToDelete(food)}
                        className="rounded-lg border border-[#F7F3EC]/12 p-2 text-[#A6A198] hover:border-red-500 hover:text-red-400"
                        aria-label={`Delete ${food.name}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Delete Dish"
        description={`Remove "${toDelete?.name}" permanently from the storefront catalog?`}
        onCancel={() => setToDelete(null)}
        onConfirm={() => {
          if (toDelete) {
            deleteFood(toDelete.id);
            addToast({
              title: "Dish Deleted",
              description: `${toDelete.name} removed from menu.`,
              variant: "info",
            });
          }
          setToDelete(null);
        }}
      />
    </div>
  );
}
