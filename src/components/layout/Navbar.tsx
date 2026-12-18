"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  Search,
  User,
  Heart,
  ShoppingBag,
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";
import { useAuthStore } from "@/store/useAuthStore";
import { useUIStore } from "@/store/useUIStore";
import { useCatalogStore } from "@/store/useCatalogStore";
import { useHydrated } from "@/hooks/useHydrated";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const mounted = useHydrated();

  const items = useCartStore((s) => s.items);
  const openCart = useCartStore((s) => s.openCart);
  const wishlistCount = useWishlistStore((s) => s.ids.length);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const user = useAuthStore((s) => s.user);
  const setSearchOpen = useUIStore((s) => s.setSearchOpen);
  const categories = useCatalogStore((s) => s.categories);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const cartCount = mounted
    ? items.reduce((sum, i) => sum + i.quantity, 0)
    : 0;
  const displayWishlist = mounted ? wishlistCount : 0;

  const isHome = pathname === "/";

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
          scrolled || !isHome
            ? "border-b border-[#F7F3EC]/10 bg-[#0B0B0A]/88 py-3.5 backdrop-blur-xl"
            : "bg-gradient-to-b from-[#0B0B0A]/85 via-[#0B0B0A]/35 to-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 focus:outline-none"
          >
            <span className="font-display text-2xl font-extrabold tracking-[0.18em] text-[#F7F3EC] transition-colors group-hover:text-[#FF6633] sm:text-3xl">
              NOIR
            </span>
            <span className="h-2 w-2 rounded-full bg-[#FF6633] transition-transform duration-300 group-hover:scale-125" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 lg:flex">
            <Link
              href="/"
              className={`text-xs font-medium tracking-[0.18em] uppercase transition-colors ${
                pathname === "/"
                  ? "text-[#FF6633]"
                  : "text-[#F7F3EC]/85 hover:text-[#F7F3EC]"
              }`}
            >
              Home
            </Link>
            <Link
              href="/menu"
              className={`text-xs font-medium tracking-[0.18em] uppercase transition-colors ${
                pathname === "/menu"
                  ? "text-[#FF6633]"
                  : "text-[#F7F3EC]/85 hover:text-[#F7F3EC]"
              }`}
            >
              Explore Menu
            </Link>

            {/* Categories Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setCatOpen(true)}
              onMouseLeave={() => setCatOpen(false)}
            >
              <button
                type="button"
                onClick={() => setCatOpen((o) => !o)}
                className="flex items-center gap-1.5 text-xs font-medium tracking-[0.18em] text-[#F7F3EC]/85 uppercase transition-colors hover:text-[#F7F3EC]"
              >
                Categories
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-300 ${
                    catOpen ? "rotate-180 text-[#FF6633]" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {catOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.22 }}
                    className="absolute left-1/2 top-full mt-4 w-[520px] -translate-x-1/2 rounded-2xl border border-[#F7F3EC]/12 bg-[#151513]/98 p-4 shadow-2xl backdrop-blur-xl"
                  >
                    <div className="mb-3 flex items-center justify-between border-b border-[#F7F3EC]/10 pb-2">
                      <span className="font-mono text-[10px] tracking-[0.2em] text-[#A6A198] uppercase">
                        Curated Kitchens
                      </span>
                      <Link
                        href="/menu"
                        className="flex items-center gap-1 text-[11px] font-medium text-[#FF6633] hover:underline"
                      >
                        View All <ArrowUpRight className="h-3 w-3" />
                      </Link>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {categories.map((cat) => (
                        <Link
                          key={cat.id}
                          href={`/menu?category=${cat.slug}`}
                          onClick={() => setCatOpen(false)}
                          className="group flex items-center gap-2.5 rounded-xl p-2 transition hover:bg-[#1C1B18]"
                        >
                          <img
                            src={cat.image}
                            alt={cat.name}
                            className="h-10 w-10 rounded-lg object-cover transition duration-300 group-hover:scale-105"
                          />
                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-[#F7F3EC] group-hover:text-[#FF6633]">
                              {cat.name}
                            </p>
                            <p className="font-mono text-[10px] text-[#A6A198]">
                              {cat.itemCount} dishes
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/about"
              className={`text-xs font-medium tracking-[0.18em] uppercase transition-colors ${
                pathname === "/about"
                  ? "text-[#FF6633]"
                  : "text-[#F7F3EC]/85 hover:text-[#F7F3EC]"
              }`}
            >
              About
            </Link>
            <Link
              href="/contact"
              className={`text-xs font-medium tracking-[0.18em] uppercase transition-colors ${
                pathname === "/contact"
                  ? "text-[#FF6633]"
                  : "text-[#F7F3EC]/85 hover:text-[#F7F3EC]"
              }`}
            >
              Contact
            </Link>
            <Link
              href="/orders"
              className={`text-xs font-medium tracking-[0.18em] uppercase transition-colors ${
                pathname.startsWith("/orders")
                  ? "text-[#FF6633]"
                  : "text-[#F7F3EC]/85 hover:text-[#F7F3EC]"
              }`}
            >
              Track Order
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search dishes"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F7F3EC]/10 bg-[#151513]/70 text-[#F7F3EC] transition hover:border-[#FF6633]/60 hover:text-[#FF6633]"
            >
              <Search className="h-4 w-4" />
            </button>

            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#F7F3EC]/10 bg-[#151513]/70 text-[#F7F3EC] transition hover:border-[#FF6633]/60 hover:text-[#FF6633]"
            >
              <Heart className="h-4 w-4" />
              {displayWishlist > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#E9A23B] px-1 font-mono text-[10px] font-bold text-[#0B0B0A]">
                  {displayWishlist}
                </span>
              )}
            </Link>

            <Link
              href={mounted && isAuthenticated ? "/profile" : "/login"}
              aria-label="Account"
              className="hidden h-10 items-center gap-2 rounded-full border border-[#F7F3EC]/10 bg-[#151513]/70 px-3.5 text-[#F7F3EC] transition hover:border-[#FF6633]/60 hover:text-[#FF6633] sm:flex"
            >
              <User className="h-4 w-4" />
              <span className="max-w-[90px] truncate text-xs font-medium">
                {mounted && isAuthenticated && user
                  ? user.fullName.split(" ")[0]
                  : "Sign In"}
              </span>
            </Link>

            <button
              type="button"
              onClick={openCart}
              aria-label="Open cart"
              className="relative flex h-10 items-center gap-2 rounded-full bg-[#FF6633] px-4 text-xs font-semibold tracking-wider text-[#0B0B0A] uppercase transition hover:bg-[#ff7a4d]"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Cart</span>
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#0B0B0A] px-1.5 font-mono text-[11px] font-bold text-[#F7F3EC]">
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F7F3EC]/15 bg-[#151513]/80 text-[#F7F3EC] lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[70] flex flex-col justify-between overflow-y-auto bg-[#0B0B0A] p-6 lg:hidden"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-display text-2xl font-extrabold tracking-[0.2em] text-[#F7F3EC]">
                  NOIR
                </span>
                <span className="h-2 w-2 rounded-full bg-[#FF6633]" />
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close mobile menu"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F7F3EC]/15 text-[#F7F3EC]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="my-8 flex flex-col gap-4">
              {[
                { label: "Home", href: "/" },
                { label: "Explore Menu", href: "/menu" },
                { label: "Track Orders", href: "/orders" },
                { label: "Wishlist", href: "/wishlist" },
                { label: "About NOIR", href: "/about" },
                { label: "Contact", href: "/contact" },
                { label: isAuthenticated ? "My Account" : "Sign In", href: isAuthenticated ? "/profile" : "/login" },
                { label: "Admin Studio", href: "/admin" },
              ].map((link, idx) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 + idx * 0.04 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between border-b border-[#F7F3EC]/10 py-3 font-display text-2xl font-bold tracking-wide ${
                      pathname === link.href ? "text-[#FF6633]" : "text-[#F7F3EC]"
                    }`}
                  >
                    {link.label}
                    <ArrowUpRight className="h-5 w-5 text-[#A6A198]" />
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="rounded-2xl border border-[#F7F3EC]/10 bg-[#151513] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#E9A23B]">
                <Sparkles className="h-4 w-4" />
                Use code WELCOME15 for 15% off
              </div>
              <p className="mt-1 text-xs text-[#A6A198]">
                Taste Beyond Ordinary — Open daily 11:00 AM to 2:00 AM.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
