"use client";

import { useParams } from "next/navigation";
import { useCatalogStore } from "@/store/useCatalogStore";
import { FoodForm } from "@/components/admin/FoodForm";

export default function AdminEditFoodPage() {
  const params = useParams<{ id: string }>();
  const foods = useCatalogStore((s) => s.foods);
  const food = foods.find((f) => f.id === params?.id);

  if (!food) {
    return (
      <div className="rounded-3xl border border-[#F7F3EC]/10 bg-[#151513] p-8 text-center">
        <p className="text-sm text-[#A6A198]">Dish not found in catalog.</p>
      </div>
    );
  }

  return <FoodForm existingFood={food} />;
}
