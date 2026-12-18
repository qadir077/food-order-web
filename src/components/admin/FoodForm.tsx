"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";
import { adminFoodSchema } from "@/validations";
import { useCatalogStore } from "@/store/useCatalogStore";
import { useUIStore } from "@/store/useUIStore";
import { FoodItem } from "@/types";
import { slugify } from "@/lib/utils";

type FoodFormValues = z.input<typeof adminFoodSchema>;

function buildNewFoodItem(
  parsed: z.output<typeof adminFoodSchema>,
  categoryLabel: string,
  ingredients: string[]
): FoodItem {
  const uid = crypto.randomUUID().slice(0, 8);
  return {
    id: `food-${uid}`,
    slug: `${slugify(parsed.name)}-${uid.slice(0, 4)}`,
    name: parsed.name,
    subtitle: parsed.subtitle,
    description: parsed.description,
    category: parsed.category,
    categoryLabel,
    price: parsed.price,
    originalPrice: parsed.originalPrice || undefined,
    rating: 4.8,
    reviewsCount: 1,
    prepTime: parsed.prepTime,
    servingSize: parsed.servingSize,
    calories: parsed.calories,
    diet: parsed.diet,
    isSignature: parsed.isSignature,
    isChefRecommended: parsed.isChefRecommended,
    popularity: 85,
    image: parsed.image,
    gallery: [parsed.image],
    ingredients,
    allergens: ["Gluten", "Dairy"],
    sizes: [
      { id: "std", label: "Signature Portion", serving: parsed.servingSize, priceDelta: 0 },
    ],
    addons: [],
    toppings: [],
    tags: parsed.isSignature ? ["Signature"] : ["New"],
  };
}

export function FoodForm({ existingFood }: { existingFood?: FoodItem }) {
  const router = useRouter();
  const categories = useCatalogStore((s) => s.categories);
  const addFood = useCatalogStore((s) => s.addFood);
  const updateFood = useCatalogStore((s) => s.updateFood);
  const addToast = useUIStore((s) => s.addToast);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FoodFormValues>({
    resolver: zodResolver(adminFoodSchema),
    defaultValues: existingFood
      ? {
          name: existingFood.name,
          subtitle: existingFood.subtitle,
          description: existingFood.description,
          category: existingFood.category,
          price: existingFood.price,
          originalPrice: existingFood.originalPrice,
          prepTime: existingFood.prepTime,
          servingSize: existingFood.servingSize,
          calories: existingFood.calories,
          diet: existingFood.diet,
          image: existingFood.image,
          ingredientsText: existingFood.ingredients.join(", "),
          isSignature: Boolean(existingFood.isSignature),
          isChefRecommended: Boolean(existingFood.isChefRecommended),
        }
      : {
          category: "burgers",
          diet: "non-veg",
          prepTime: "16 mins",
          servingSize: "320g • Serves 1",
          calories: 620,
          price: 599,
          image: "/images/food-truffle-burger.jpg",
          isSignature: false,
          isChefRecommended: false,
        },
  });

  const onSubmit = (raw: FoodFormValues) => {
    const parsed = adminFoodSchema.parse(raw);
    const cat = categories.find((c) => c.slug === parsed.category);
    const ingredients = parsed.ingredientsText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    if (existingFood) {
      updateFood(existingFood.id, {
        name: parsed.name,
        subtitle: parsed.subtitle,
        description: parsed.description,
        category: parsed.category,
        categoryLabel: cat?.name ?? parsed.category,
        price: parsed.price,
        originalPrice: parsed.originalPrice || undefined,
        prepTime: parsed.prepTime,
        servingSize: parsed.servingSize,
        calories: parsed.calories,
        diet: parsed.diet,
        image: parsed.image,
        gallery: [parsed.image],
        ingredients,
        isSignature: parsed.isSignature,
        isChefRecommended: parsed.isChefRecommended,
      });
      addToast({
        title: "Dish Updated",
        description: `${parsed.name} saved to catalog.`,
        variant: "success",
      });
    } else {
      const newFood = buildNewFoodItem(
        parsed,
        cat?.name ?? parsed.category,
        ingredients
      );
      addFood(newFood);
      addToast({
        title: "Dish Published",
        description: `${parsed.name} is now live on the menu.`,
        variant: "success",
      });
    }
    router.push("/admin/foods");
  };

  return (
    <div className="mx-auto max-w-3xl">
      <Link
        href="/admin/foods"
        className="inline-flex items-center gap-2 text-xs font-medium text-[#A6A198] hover:text-[#FF6633]"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Foods
      </Link>

      <h1 className="mt-4 font-display text-3xl font-extrabold text-[#F7F3EC]">
        {existingFood ? `Edit ${existingFood.name}` : "Add New Dish"}
      </h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-6 space-y-5 rounded-3xl border border-[#F7F3EC]/10 bg-[#151513] p-6 sm:p-8"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs text-[#A6A198]">Dish Name</label>
            <input
              {...register("name")}
              className="mt-1.5 w-full rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-4 py-2.5 text-sm text-[#F7F3EC]"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>
            )}
          </div>
          <div>
            <label className="text-xs text-[#A6A198]">Subtitle</label>
            <input
              {...register("subtitle")}
              className="mt-1.5 w-full rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-4 py-2.5 text-sm text-[#F7F3EC]"
            />
            {errors.subtitle && (
              <p className="mt-1 text-xs text-red-400">{errors.subtitle.message}</p>
            )}
          </div>
        </div>

        <div>
          <label className="text-xs text-[#A6A198]">Description</label>
          <textarea
            rows={3}
            {...register("description")}
            className="mt-1.5 w-full rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-4 py-2.5 text-sm text-[#F7F3EC]"
          />
          {errors.description && (
            <p className="mt-1 text-xs text-red-400">{errors.description.message}</p>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="text-xs text-[#A6A198]">Category</label>
            <select
              {...register("category")}
              className="mt-1.5 w-full rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-3 py-2.5 text-sm text-[#F7F3EC]"
            >
              {categories.map((c) => (
                <option key={c.id} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs text-[#A6A198]">Diet Type</label>
            <select
              {...register("diet")}
              className="mt-1.5 w-full rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-3 py-2.5 text-sm text-[#F7F3EC]"
            >
              <option value="veg">Veg</option>
              <option value="non-veg">Non-Veg</option>
            </select>
          </div>

          <div>
            <label className="text-xs text-[#A6A198]">Price (INR)</label>
            <input
              type="number"
              {...register("price")}
              className="mt-1.5 w-full rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-4 py-2.5 text-sm text-[#F7F3EC]"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="text-xs text-[#A6A198]">Prep Time</label>
            <input
              {...register("prepTime")}
              className="mt-1.5 w-full rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-4 py-2.5 text-sm text-[#F7F3EC]"
            />
          </div>
          <div>
            <label className="text-xs text-[#A6A198]">Serving Size</label>
            <input
              {...register("servingSize")}
              className="mt-1.5 w-full rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-4 py-2.5 text-sm text-[#F7F3EC]"
            />
          </div>
          <div>
            <label className="text-xs text-[#A6A198]">Calories</label>
            <input
              type="number"
              {...register("calories")}
              className="mt-1.5 w-full rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-4 py-2.5 text-sm text-[#F7F3EC]"
            />
          </div>
        </div>

        <div>
          <label className="text-xs text-[#A6A198]">Image Path / URL</label>
          <input
            {...register("image")}
            className="mt-1.5 w-full rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-4 py-2.5 text-sm text-[#F7F3EC]"
          />
        </div>

        <div>
          <label className="text-xs text-[#A6A198]">
            Ingredients (comma-separated)
          </label>
          <input
            {...register("ingredientsText")}
            placeholder="Wagyu Beef, Aged Cheddar, Black Truffle"
            className="mt-1.5 w-full rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-4 py-2.5 text-sm text-[#F7F3EC]"
          />
          {errors.ingredientsText && (
            <p className="mt-1 text-xs text-red-400">
              {errors.ingredientsText.message}
            </p>
          )}
        </div>

        <div className="flex flex-wrap gap-6 pt-2">
          <label className="flex items-center gap-2 text-xs text-[#F7F3EC]">
            <input
              type="checkbox"
              {...register("isSignature")}
              className="h-4 w-4 accent-[#FF6633]"
            />
            Feature as Signature Dish
          </label>
          <label className="flex items-center gap-2 text-xs text-[#F7F3EC]">
            <input
              type="checkbox"
              {...register("isChefRecommended")}
              className="h-4 w-4 accent-[#FF6633]"
            />
            Chef&apos;s Recommendation
          </label>
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-[#FF6633] px-8 py-3.5 text-xs font-bold tracking-wider text-[#0B0B0A] uppercase"
        >
          <Save className="h-4 w-4" />
          {existingFood ? "Update Dish" : "Publish Dish"}
        </button>
      </form>
    </div>
  );
}
