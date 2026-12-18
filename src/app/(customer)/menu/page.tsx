import { Suspense } from "react";
import { MenuExplorer } from "@/components/food/MenuExplorer";

export default function MenuPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#0B0B0A] text-sm text-[#A6A198]">
          Loading NOIR Tasting Menu...
        </div>
      }
    >
      <MenuExplorer />
    </Suspense>
  );
}
