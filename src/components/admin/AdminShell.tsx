"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  UtensilsCrossed,
  FolderKanban,
  ShoppingBag,
  Ticket,
  MessageSquareQuote,
  BarChart3,
  FileSpreadsheet,
  Settings,
  ArrowLeft,
  Menu,
  X,
} from "lucide-react";

const NAV_ITEMS = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Orders", href: "/admin/orders", icon: ShoppingBag },
  { label: "Foods", href: "/admin/foods", icon: UtensilsCrossed },
  { label: "Categories", href: "/admin/categories", icon: FolderKanban },
  { label: "Users", href: "/admin/users", icon: Users },
  { label: "Coupons", href: "/admin/coupons", icon: Ticket },
  { label: "Reviews", href: "/admin/reviews", icon: MessageSquareQuote },
  { label: "Analytics", href: "/admin/analytics", icon: BarChart3 },
  { label: "Reports", href: "/admin/reports", icon: FileSpreadsheet },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between p-5">
      <div>
        <div className="flex items-center justify-between border-b border-[#F7F3EC]/10 pb-5">
          <Link href="/admin" className="flex items-center gap-2">
            <span className="font-display text-2xl font-extrabold tracking-[0.2em] text-[#F7F3EC]">
              NOIR
            </span>
            <span className="rounded-md bg-[#FF6633]/15 px-2 py-0.5 font-mono text-[10px] font-bold text-[#FF6633] uppercase">
              Studio
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1.5 text-[#A6A198] lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="mt-6 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-semibold tracking-wide transition ${
                  active
                    ? "bg-[#FF6633] text-[#0B0B0A]"
                    : "text-[#A6A198] hover:bg-[#1C1B18] hover:text-[#F7F3EC]"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-[#F7F3EC]/10 pt-4">
        <Link
          href="/"
          className="flex items-center justify-center gap-2 rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] py-2.5 text-xs font-semibold text-[#F7F3EC] transition hover:border-[#FF6633] hover:text-[#FF6633]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Storefront
        </Link>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#0B0B0A] text-[#F7F3EC]">
      {/* Desktop Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-[#F7F3EC]/10 bg-[#151513] lg:block">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-[#0B0B0A]/80 backdrop-blur-sm"
          />
          <aside className="relative z-10 h-full w-64 border-r border-[#F7F3EC]/10 bg-[#151513]">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#F7F3EC]/10 bg-[#0B0B0A]/90 px-4 py-3.5 backdrop-blur-xl sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-[#F7F3EC]/12 p-2 text-[#F7F3EC] lg:hidden"
              aria-label="Open admin menu"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#FF6633] uppercase">
                NOIR Operations Console
              </p>
              <p className="text-xs text-[#A6A198]">
                Bandra Flagship &amp; Cloud Kitchens
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/admin/foods/new"
              className="rounded-full bg-[#FF6633] px-4 py-2 text-[11px] font-bold tracking-wider text-[#0B0B0A] uppercase transition hover:bg-[#ff7a4d]"
            >
              + Add Dish
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
