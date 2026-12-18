"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Search,
  SlidersHorizontal,
  X,
  ArrowDownUp,
  RotateCcw,
} from "lucide-react";
import { useCatalogStore } from "@/store/useCatalogStore";
import { CategorySlug, DietType } from "@/types";
import { FoodCard } from "@/components/food/FoodCard";
import { formatINR } from "@/lib/utils";

type SortMode = "popularity" | "rating" | "price-asc" | "price-desc";

const PAGE_SIZE = 9;

export function MenuExplorer() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const foods = useCatalogStore((s) => s.foods);
  const categories = useCatalogStore((s) => s.categories);

  const paramCategory = (searchParams.get("category") as CategorySlug | null) ?? "all";
  const paramSort = (searchParams.get("sort") as SortMode | null) ?? "popularity";

  const selectedCategory: CategorySlug | "all" = paramCategory || "all";
  const [dietFilter, setDietFilter] = useState<"all" | DietType>("all");
  const [maxPrice, setMaxPrice] = useState<number>(900);
  const [sortOverride, setSortOverride] = useState<SortMode | null>(null);
  const sortBy: SortMode = sortOverride ?? paramSort;
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filteredFoods = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = foods.filter((item) => {
      if (selectedCategory !== "all" && item.category !== selectedCategory) {
        return false;
      }
      if (dietFilter !== "all" && item.diet !== dietFilter) {
        return false;
      }
      if (item.price > maxPrice) {
        return false;
      }
      if (q) {
        const hit =
          item.name.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.categoryLabel.toLowerCase().includes(q) ||
          item.ingredients.some((i) => i.toLowerCase().includes(q));
        if (!hit) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      switch (sortBy) {
        case "rating":
          return b.rating - a.rating || b.reviewsCount - a.reviewsCount;
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "popularity":
        default:
          return b.popularity - a.popularity;
      }
    });
  }, [foods, selectedCategory, dietFilter, maxPrice, searchQuery, sortBy]);

  const displayedFoods = filteredFoods.slice(0, visibleCount);
  const hasMore = visibleCount < filteredFoods.length;

  const activeFiltersCount =
    (selectedCategory !== "all" ? 1 : 0) +
    (dietFilter !== "all" ? 1 : 0) +
    (maxPrice < 900 ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0);

  const clearAllFilters = () => {
    setDietFilter("all");
    setMaxPrice(900);
    setSortOverride("popularity");
    setSearchQuery("");
    setVisibleCount(PAGE_SIZE);
    router.replace("/menu", { scroll: false });
  };

  const selectCategory = (slug: CategorySlug | "all") => {
    setVisibleCount(PAGE_SIZE);
    if (slug === "all") {
      router.replace("/menu", { scroll: false });
    } else {
      router.replace(`/menu?category=${slug}`, { scroll: false });
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B0A] pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="border-b border-[#F7F3EC]/10 pb-10">
          <p className="font-mono text-[11px] tracking-[0.26em] text-[#FF6633] uppercase">
            Complete Atelier Menu
          </p>
          <div className="mt-3 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#F7F3EC] sm:text-6xl">
              EXPLORE THE PASS.
            </h1>
            <p className="max-w-md text-sm text-[#A6A198]">
              {foods.length} dishes across 9 curated kitchens. Customize sizes, artisanal add-ons, and spice levels to order.
            </p>
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-8 flex gap-2.5 overflow-x-auto pb-2">
          <button
            type="button"
            onClick={() => selectCategory("all")}
            className={`shrink-0 rounded-full px-5 py-2.5 text-xs font-semibold tracking-wider uppercase transition ${
              selectedCategory === "all"
                ? "bg-[#FF6633] text-[#0B0B0A]"
                : "border border-[#F7F3EC]/12 bg-[#151513] text-[#F7F3EC]/80 hover:border-[#FF6633]/50"
            }`}
          >
            All Kitchens ({foods.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => selectCategory(cat.slug)}
              className={`shrink-0 rounded-full px-5 py-2.5 text-xs font-semibold tracking-wider uppercase transition ${
                selectedCategory === cat.slug
                  ? "bg-[#FF6633] text-[#0B0B0A]"
                  : "border border-[#F7F3EC]/12 bg-[#151513] text-[#F7F3EC]/80 hover:border-[#FF6633]/50"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Search, Diet, Price, Sort Bar */}
        <div className="mt-6 grid gap-4 rounded-3xl border border-[#F7F3EC]/10 bg-[#151513] p-4 sm:p-5 lg:grid-cols-12 lg:items-center">
          {/* Search */}
          <div className="relative lg:col-span-4">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A6A198]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder="Search dish or ingredient..."
              className="w-full rounded-2xl border border-[#F7F3EC]/10 bg-[#0B0B0A] py-2.5 pl-10 pr-4 text-sm text-[#F7F3EC] placeholder:text-[#A6A198] focus:border-[#FF6633] focus:outline-none"
            />
          </div>

          {/* Diet Filter */}
          <div className="flex items-center gap-2 lg:col-span-3">
            {(
              [
                { key: "all", label: "All Diet" },
                { key: "veg", label: "Pure Veg" },
                { key: "non-veg", label: "Non-Veg" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => {
                  setDietFilter(opt.key);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={`flex-1 rounded-xl py-2.5 text-xs font-semibold transition ${
                  dietFilter === opt.key
                    ? "bg-[#F7F3EC] text-[#0B0B0A]"
                    : "border border-[#F7F3EC]/10 bg-[#0B0B0A] text-[#A6A198] hover:text-[#F7F3EC]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Max Price Range */}
          <div className="flex items-center gap-3 lg:col-span-3">
            <SlidersHorizontal className="h-4 w-4 shrink-0 text-[#E9A23B]" />
            <div className="flex-1">
              <div className="flex justify-between text-[11px]">
                <span className="text-[#A6A198]">Max Price</span>
                <span className="font-mono font-semibold text-[#E9A23B]">
                  {formatINR(maxPrice)}
                </span>
              </div>
              <input
                type="range"
                min={250}
                max={900}
                step={50}
                value={maxPrice}
                onChange={(e) => {
                  setMaxPrice(Number(e.target.value));
                  setVisibleCount(PAGE_SIZE);
                }}
                className="mt-1 w-full accent-[#FF6633]"
              />
            </div>
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2 lg:col-span-2">
            <ArrowDownUp className="h-4 w-4 shrink-0 text-[#FF6633]" />
            <select
              value={sortBy}
              onChange={(e) => setSortOverride(e.target.value as SortMode)}
              aria-label="Sort dishes"
              className="w-full rounded-xl border border-[#F7F3EC]/10 bg-[#0B0B0A] px-3 py-2.5 text-xs font-medium text-[#F7F3EC] focus:border-[#FF6633] focus:outline-none"
            >
              <option value="popularity">Most Popular</option>
              <option value="rating">Top Rated</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
            </select>
          </div>
        </div>

        {/* Active Filter Chips */}
        {activeFiltersCount > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] text-[#A6A198]">
              Active filters ({activeFiltersCount}):
            </span>

            {selectedCategory !== "all" && (
              <button
                type="button"
                onClick={() => selectCategory("all")}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#FF6633]/40 bg-[#FF6633]/10 px-3 py-1 text-xs text-[#FF6633]"
              >
                Category: {selectedCategory}
                <X className="h-3 w-3" />
              </button>
            )}

            {dietFilter !== "all" && (
              <button
                type="button"
                onClick={() => setDietFilter("all")}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#FF6633]/40 bg-[#FF6633]/10 px-3 py-1 text-xs text-[#FF6633]"
              >
                Diet: {dietFilter}
                <X className="h-3 w-3" />
              </button>
            )}

            {maxPrice < 900 && (
              <button
                type="button"
                onClick={() => setMaxPrice(900)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#FF6633]/40 bg-[#FF6633]/10 px-3 py-1 text-xs text-[#FF6633]"
              >
                Under {formatINR(maxPrice)}
                <X className="h-3 w-3" />
              </button>
            )}

            {searchQuery.trim() && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#FF6633]/40 bg-[#FF6633]/10 px-3 py-1 text-xs text-[#FF6633]"
              >
                &ldquo;{searchQuery}&rdquo;
                <X className="h-3 w-3" />
              </button>
            )}

            <button
              type="button"
              onClick={clearAllFilters}
              className="inline-flex items-center gap-1 text-xs text-[#A6A198] underline hover:text-[#F7F3EC]"
            >
              <RotateCcw className="h-3 w-3" /> Clear all
            </button>
          </div>
        )}

        {/* Results Grid */}
        <div className="mt-8 flex items-center justify-between text-xs text-[#A6A198]">
          <span>
            Showing <strong className="text-[#F7F3EC]">{displayedFoods.length}</strong> of{" "}
            <strong className="text-[#F7F3EC]">{filteredFoods.length}</strong> dishes
          </span>
        </div>

        {displayedFoods.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-[#F7F3EC]/10 bg-[#151513] p-14 text-center">
            <h2 className="font-display text-2xl font-bold text-[#F7F3EC]">
              No dishes match your filter
            </h2>
            <p className="mt-2 text-sm text-[#A6A198]">
              Try increasing the maximum price or resetting your kitchen selection.
            </p>
            <button
              type="button"
              onClick={clearAllFilters}
              className="mt-6 rounded-full bg-[#FF6633] px-6 py-3 text-xs font-bold tracking-wider text-[#0B0B0A] uppercase"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {displayedFoods.map((food, idx) => (
                <FoodCard key={food.id} food={food} index={idx} />
              ))}
            </div>

            {hasMore && (
              <div className="mt-12 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#F7F3EC]/20 bg-[#151513] px-8 py-3.5 text-xs font-bold tracking-[0.2em] text-[#F7F3EC] uppercase transition hover:border-[#FF6633] hover:text-[#FF6633]"
                >
                  Load More Dishes ({filteredFoods.length - displayedFoods.length} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
