"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Search, X, ArrowRight, Star } from "lucide-react";
import { useUIStore } from "@/store/useUIStore";
import { useCatalogStore } from "@/store/useCatalogStore";
import { formatINR } from "@/lib/utils";
import { DietBadge } from "@/components/ui/DietBadge";

export function SearchOverlay() {
  const searchOpen = useUIStore((s) => s.searchOpen);
  const setSearchOpen = useUIStore((s) => s.setSearchOpen);
  const foods = useCatalogStore((s) => s.foods);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(!searchOpen);
      }
      if (e.key === "Escape" && searchOpen) {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [searchOpen, setSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return foods.filter((f) => f.isSignature).slice(0, 6);
    return foods
      .filter(
        (f) =>
          f.name.toLowerCase().includes(q) ||
          f.categoryLabel.toLowerCase().includes(q) ||
          f.ingredients.some((i) => i.toLowerCase().includes(q)) ||
          f.subtitle.toLowerCase().includes(q)
      )
      .slice(0, 8);
  }, [foods, query]);

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[85] flex items-start justify-center bg-[#0B0B0A]/90 px-4 pt-20 backdrop-blur-xl sm:pt-28"
          onClick={() => setSearchOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-3xl border border-[#F7F3EC]/12 bg-[#151513] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[#F7F3EC]/10 px-5 py-4">
              <Search className="h-5 w-5 text-[#FF6633]" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Truffle Burger, Ramen, Biryani, Lava Cake..."
                className="w-full bg-transparent text-base text-[#F7F3EC] placeholder:text-[#A6A198] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="rounded-full border border-[#F7F3EC]/10 p-1.5 text-[#A6A198] transition hover:text-[#F7F3EC]"
                aria-label="Close search"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[65vh] overflow-y-auto p-4 sm:p-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#A6A198] uppercase">
                  {query.trim() ? `Matches (${results.length})` : "Signature Cravings"}
                </span>
                <Link
                  href="/menu"
                  onClick={() => setSearchOpen(false)}
                  className="flex items-center gap-1 text-xs font-medium text-[#FF6633] hover:underline"
                >
                  Full Menu <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {results.length === 0 ? (
                <div className="py-10 text-center">
                  <p className="text-sm text-[#A6A198]">
                    No dishes found for &ldquo;{query}&rdquo;.
                  </p>
                </div>
              ) : (
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {results.map((item) => (
                    <Link
                      key={item.id}
                      href={`/food/${item.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="group flex items-center gap-3 rounded-2xl border border-[#F7F3EC]/6 bg-[#1C1B18] p-2.5 transition hover:border-[#FF6633]/40"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-16 w-16 shrink-0 rounded-xl object-cover transition duration-300 group-hover:scale-105"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <DietBadge diet={item.diet} />
                          <p className="truncate text-sm font-semibold text-[#F7F3EC] group-hover:text-[#FF6633]">
                            {item.name}
                          </p>
                        </div>
                        <p className="truncate text-xs text-[#A6A198]">
                          {item.categoryLabel} • {item.prepTime}
                        </p>
                        <div className="mt-1 flex items-center justify-between">
                          <span className="font-mono text-xs font-semibold text-[#E9A23B]">
                            {formatINR(item.price)}
                          </span>
                          <span className="flex items-center gap-1 text-[11px] text-[#A6A198]">
                            <Star className="h-3 w-3 fill-[#E9A23B] text-[#E9A23B]" />
                            {item.rating}
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
