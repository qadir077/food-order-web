export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function cn(...classes: Array<string | undefined | null | false>): string {
  return classes.filter(Boolean).join(" ");
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export function generateCartItemKey(
  foodId: string,
  sizeId?: string,
  addonIds: string[] = [],
  toppingIds: string[] = [],
  instructions = ""
): string {
  const sortedAddons = [...addonIds].sort().join(",");
  const sortedToppings = [...toppingIds].sort().join(",");
  return `${foodId}__${sizeId ?? "std"}__${sortedAddons}__${sortedToppings}__${instructions.trim()}`;
}

export function formatShortDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
}
