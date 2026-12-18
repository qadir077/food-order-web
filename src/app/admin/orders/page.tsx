"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Eye } from "lucide-react";
import { useOrderStore } from "@/store/useOrderStore";
import { useUIStore } from "@/store/useUIStore";
import { ORDER_STATUS_SEQUENCE } from "@/data/orders";
import { OrderStatus } from "@/types";
import { formatINR, formatShortDate } from "@/lib/utils";

const PAGE_SIZE = 4;

export default function AdminOrdersPage() {
  const orders = useOrderStore((s) => s.orders);
  const updateOrderStatus = useOrderStore((s) => s.updateOrderStatus);
  const addToast = useUIStore((s) => s.addToast);

  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orders.filter((o) => {
      if (statusFilter !== "all" && o.status !== statusFilter) return false;
      if (
        q &&
        !o.orderNumber.toLowerCase().includes(q) &&
        !o.customerName.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [orders, query, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-extrabold text-[#F7F3EC]">
          Orders &amp; Dispatch ({orders.length})
        </h1>
        <p className="mt-1 text-xs text-[#A6A198]">
          Filter orders, inspect tickets, and advance kitchen preparation status.
        </p>
      </div>

      <div className="flex flex-wrap gap-3 rounded-2xl border border-[#F7F3EC]/10 bg-[#151513] p-4">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A6A198]" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search order # or customer..."
            className="w-full rounded-xl border border-[#F7F3EC]/10 bg-[#0B0B0A] py-2.5 pl-9 pr-3 text-xs text-[#F7F3EC]"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          className="rounded-xl border border-[#F7F3EC]/10 bg-[#0B0B0A] px-3.5 py-2.5 text-xs text-[#F7F3EC]"
        >
          <option value="all">All Statuses</option>
          {ORDER_STATUS_SEQUENCE.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
      </div>

      <div className="overflow-hidden rounded-3xl border border-[#F7F3EC]/10 bg-[#151513]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#F7F3EC]/10 font-mono text-[10px] tracking-wider text-[#A6A198] uppercase">
                <th className="p-4">Order</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Date</th>
                <th className="p-4">Total</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F7F3EC]/8">
              {paged.map((order) => (
                <tr key={order.id} className="hover:bg-white/[0.02]">
                  <td className="p-4 font-mono font-bold text-[#F7F3EC]">
                    {order.orderNumber}
                  </td>
                  <td className="p-4">
                    <p className="font-semibold text-[#F7F3EC]">{order.customerName}</p>
                    <p className="text-[11px] text-[#A6A198]">{order.paymentMethod}</p>
                  </td>
                  <td className="p-4 text-[#A6A198]">
                    {formatShortDate(order.createdAt)}
                  </td>
                  <td className="p-4 font-mono font-semibold text-[#E9A23B]">
                    {formatINR(order.total)}
                  </td>
                  <td className="p-4">
                    <select
                      value={order.status}
                      onChange={(e) => {
                        const next = e.target.value as OrderStatus;
                        updateOrderStatus(order.id, next);
                        addToast({
                          title: "Order Status Updated",
                          description: `${order.orderNumber} → ${next}`,
                          variant: "success",
                        });
                      }}
                      className="rounded-lg border border-[#F7F3EC]/15 bg-[#0B0B0A] px-2.5 py-1.5 font-mono text-[11px] text-[#F7F3EC]"
                    >
                      {ORDER_STATUS_SEQUENCE.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="p-4 text-right">
                    <Link
                      href={`/admin/orders/${order.id}`}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#F7F3EC]/12 px-3 py-1.5 text-[11px] text-[#F7F3EC] hover:border-[#FF6633] hover:text-[#FF6633]"
                    >
                      <Eye className="h-3.5 w-3.5" /> View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between text-xs text-[#A6A198]">
        <span>
          Page {page} of {totalPages}
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
            className="rounded-full border border-[#F7F3EC]/15 px-4 py-1.5 disabled:opacity-40"
          >
            Previous
          </button>
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="rounded-full border border-[#F7F3EC]/15 px-4 py-1.5 disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
