import { DietType } from "@/types";

export function DietBadge({ diet }: { diet: DietType }) {
  const isVeg = diet === "veg";
  return (
    <span
      title={isVeg ? "Vegetarian" : "Non-Vegetarian"}
      className={`inline-flex h-4 w-4 items-center justify-center rounded-[3px] border ${
        isVeg ? "border-emerald-400" : "border-[#FF6633]"
      }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          isVeg ? "bg-emerald-400" : "bg-[#FF6633]"
        }`}
      />
    </span>
  );
}
