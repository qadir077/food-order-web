"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, ArrowRight, Package, Clock, CheckCircle2 } from "lucide-react";
import { useOrderStore } from "@/store/useOrderStore";
import { formatINR, formatShortDate } from "@/lib/utils";

export default function OrdersPage() {
  const router = useRouter();
  const orders = useOrderStore((s) => s.orders);
  const [lookup, setLookup] = useState("");

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lookup.trim()) return;
    router.push(`/orders/${lookup.trim().toUpperCase()}`);
  };

  return (
    <div className="min-h-screen bg-[#0B0B0A] pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#F7F3EC]/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.26em] text-[#FF6633] uppercase">
              Live Kitchen Telemetry
            </p>
            <h1 className="mt-2 font-display text-4xl font-extrabold text-[#F7F3EC] sm:text-5xl">
              YOUR ORDERS.
            </h1>
          </div>

          <form onSubmit={handleLookup} className="flex w-full max-w-sm gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A6A198]" />
              <input
                type="text"
                value={lookup}
                onChange={(e) => setLookup(e.target.value)}
                placeholder="Order ID (e.g. NOIR-8492)"
                className="w-full rounded-full border border-[#F7F3EC]/12 bg-[#151513] py-2.5 pl-10 pr-4 font-mono text-xs text-[#F7F3EC] placeholder:text-[#A6A198] focus:border-[#FF6633] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="rounded-full bg-[#FF6633] px-5 py-2.5 text-xs font-bold text-[#0B0B0A] uppercase"
            >
              Track
            </button>
          </form>
        </div>

        <div className="mt-10 space-y-4">
          {orders.map((order) => {
            const delivered = order.status === "Delivered";
            return (
              <Link
                key={order.id}
                href={`/orders/${order.orderNumber}`}
                className="group block rounded-3xl border border-[#F7F3EC]/10 bg-[#151513] p-5 transition hover:border-[#FF6633]/50 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
                        delivered
                          ? "bg-emerald-500/15 text-emerald-400"
                          : "bg-[#FF6633]/15 text-[#FF6633]"
                      }`}
                    >
                      {delivered ? (
                        <CheckCircle2 className="h-5 w-5" />
                      ) : (
                        <Package className="h-5 w-5" />
                      )}
                    </div>
                    <div>
                      <p className="font-mono text-sm font-bold text-[#F7F3EC]">
                        {order.orderNumber}
                      </p>
                      <p className="text-xs text-[#A6A198]">
                        {formatShortDate(order.createdAt)} • {order.items.length}{" "}
                        {order.items.length === 1 ? "dish" : "dishes"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span
                      className={`rounded-full px-3.5 py-1 font-mono text-[11px] font-semibold uppercase ${
                        delivered
                          ? "bg-emerald-500/15 text-emerald-300"
                          : "bg-[#E9A23B]/15 text-[#E9A23B]"
                      }`}
                    >
                      {order.status}
                    </span>
                    <span className="font-mono text-base font-bold text-[#F7F3EC]">
                      {formatINR(order.total)}
                    </span>
                    <ArrowRight className="h-4 w-4 text-[#A6A198] transition group-hover:translate-x-1 group-hover:text-[#FF6633]" />
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[#F7F3EC]/8 pt-4">
                  {order.items.map((item, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-2 rounded-full bg-[#1C1B18] px-3 py-1 text-xs text-[#F7F3EC]/85"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-5 w-5 rounded-full object-cover"
                      />
                      {item.quantity}× {item.name}
                    </span>
                  ))}
                  {!delivered && (
                    <span className="ml-auto inline-flex items-center gap-1 font-mono text-xs text-[#FF6633]">
                      <Clock className="h-3.5 w-3.5" /> ETA {order.estimatedDelivery}
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
