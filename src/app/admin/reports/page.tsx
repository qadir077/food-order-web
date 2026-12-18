"use client";

import { Download } from "lucide-react";
import { useOrderStore } from "@/store/useOrderStore";
import { useUIStore } from "@/store/useUIStore";
import { formatINR, formatShortDate } from "@/lib/utils";

export default function AdminReportsPage() {
  const orders = useOrderStore((s) => s.orders);
  const addToast = useUIStore((s) => s.addToast);

  const exportCsv = () => {
    const header = "OrderNumber,Customer,Date,PaymentMethod,Status,TotalINR\n";
    const rows = orders
      .map(
        (o) =>
          `${o.orderNumber},"${o.customerName}",${formatShortDate(o.createdAt)},${o.paymentMethod},${o.status},${o.total}`
      )
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "noir-orders-report.csv";
    a.click();
    URL.revokeObjectURL(url);
    addToast({
      title: "Report Downloaded",
      description: "noir-orders-report.csv exported.",
      variant: "success",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-[#F7F3EC]">
            Financial &amp; Operations Reports
          </h1>
          <p className="mt-1 text-xs text-[#A6A198]">
            Monthly kitchen ledger and downloadable CSV dispatch summaries.
          </p>
        </div>
        <button
          type="button"
          onClick={exportCsv}
          className="inline-flex items-center gap-2 rounded-full bg-[#FF6633] px-5 py-2.5 text-xs font-bold text-[#0B0B0A] uppercase"
        >
          <Download className="h-4 w-4" /> Export CSV
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-3xl border border-[#F7F3EC]/10 bg-[#151513] p-5">
          <span className="font-mono text-[10px] text-[#A6A198] uppercase">
            Avg Order Value
          </span>
          <p className="mt-2 font-mono text-2xl font-bold text-[#E9A23B]">
            {formatINR(
              Math.round(
                orders.reduce((s, o) => s + o.total, 0) / Math.max(1, orders.length)
              )
            )}
          </p>
        </div>
        <div className="rounded-3xl border border-[#F7F3EC]/10 bg-[#151513] p-5">
          <span className="font-mono text-[10px] text-[#A6A198] uppercase">
            On-Time Dispatch SLA
          </span>
          <p className="mt-2 font-mono text-2xl font-bold text-emerald-400">97.4%</p>
        </div>
        <div className="rounded-3xl border border-[#F7F3EC]/10 bg-[#151513] p-5">
          <span className="font-mono text-[10px] text-[#A6A198] uppercase">
            Repeat Guest Rate
          </span>
          <p className="mt-2 font-mono text-2xl font-bold text-[#FF6633]">68.2%</p>
        </div>
      </div>
    </div>
  );
}
