"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, UtensilsCrossed, Search, ShoppingBag, User } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { useUIStore } from "@/store/useUIStore";
import { useAuthStore } from "@/store/useAuthStore";
import { useHydrated } from "@/hooks/useHydrated";

export function MobileBottomNav() {
  const pathname = usePathname();
  const mounted = useHydrated();
  const items = useCartStore((s) => s.items);
  const openCart = useCartStore((s) => s.openCart);
  const setSearchOpen = useUIStore((s) => s.setSearchOpen);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  const count = mounted ? items.reduce((s, i) => s + i.quantity, 0) : 0;

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#F7F3EC]/10 bg-[#0B0B0A]/95 px-2 py-2 backdrop-blur-xl lg:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-5 items-center">
        <Link
          href="/"
          className={`flex flex-col items-center gap-1 py-1 text-[10px] font-medium tracking-wider uppercase ${
            pathname === "/" ? "text-[#FF6633]" : "text-[#A6A198]"
          }`}
        >
          <Home className="h-4 w-4" />
          Home
        </Link>
        <Link
          href="/menu"
          className={`flex flex-col items-center gap-1 py-1 text-[10px] font-medium tracking-wider uppercase ${
            pathname === "/menu" ? "text-[#FF6633]" : "text-[#A6A198]"
          }`}
        >
          <UtensilsCrossed className="h-4 w-4" />
          Menu
        </Link>
        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          className="flex flex-col items-center gap-1 py-1 text-[10px] font-medium tracking-wider text-[#A6A198] uppercase"
        >
          <Search className="h-4 w-4" />
          Search
        </button>
        <button
          type="button"
          onClick={openCart}
          className="relative flex flex-col items-center gap-1 py-1 text-[10px] font-medium tracking-wider text-[#F7F3EC] uppercase"
        >
          <ShoppingBag className="h-4 w-4 text-[#FF6633]" />
          Cart
          {count > 0 && (
            <span className="absolute right-4 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#FF6633] px-1 font-mono text-[9px] font-bold text-[#0B0B0A]">
              {count}
            </span>
          )}
        </button>
        <Link
          href={mounted && isAuthenticated ? "/profile" : "/login"}
          className={`flex flex-col items-center gap-1 py-1 text-[10px] font-medium tracking-wider uppercase ${
            pathname.startsWith("/profile") ? "text-[#FF6633]" : "text-[#A6A198]"
          }`}
        >
          <User className="h-4 w-4" />
          Account
        </Link>
      </div>
    </nav>
  );
}
