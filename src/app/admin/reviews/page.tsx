"use client";

import { Star } from "lucide-react";
import { useCatalogStore } from "@/store/useCatalogStore";
import { useUIStore } from "@/store/useUIStore";
import { ReviewItem } from "@/types";

export default function AdminReviewsPage() {
  const reviews = useCatalogStore((s) => s.reviews);
  const updateReviewStatus = useCatalogStore((s) => s.updateReviewStatus);
  const addToast = useUIStore((s) => s.addToast);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-extrabold text-[#F7F3EC]">
          Guest Reviews Moderation
        </h1>
        <p className="mt-1 text-xs text-[#A6A198]">
          Publish, flag, or hide dish feedback across product detail pages.
        </p>
      </div>

      <div className="space-y-3">
        {reviews.map((rev) => (
          <div
            key={rev.id}
            className="flex flex-col justify-between gap-4 rounded-3xl border border-[#F7F3EC]/10 bg-[#151513] p-5 sm:flex-row sm:items-center"
          >
            <div>
              <div className="flex items-center gap-3">
                <span className="font-semibold text-[#F7F3EC]">
                  {rev.customerName}
                </span>
                <span className="font-mono text-xs text-[#FF6633]">
                  {rev.foodName}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-xs text-[#E9A23B]">
                  <Star className="h-3 w-3 fill-[#E9A23B]" /> {rev.rating}
                </span>
              </div>
              <p className="mt-2 text-sm text-[#A6A198]">&ldquo;{rev.comment}&rdquo;</p>
            </div>

            <select
              value={rev.status}
              onChange={(e) => {
                const st = e.target.value as ReviewItem["status"];
                updateReviewStatus(rev.id, st);
                addToast({
                  title: "Review Status Updated",
                  description: `Marked as ${st}`,
                  variant: "info",
                });
              }}
              className="self-start rounded-xl border border-[#F7F3EC]/15 bg-[#0B0B0A] px-3.5 py-2 font-mono text-xs text-[#F7F3EC] sm:self-auto"
            >
              <option value="Published">Published</option>
              <option value="Flagged">Flagged</option>
              <option value="Hidden">Hidden</option>
            </select>
          </div>
        ))}
      </div>
    </div>
  );
}
