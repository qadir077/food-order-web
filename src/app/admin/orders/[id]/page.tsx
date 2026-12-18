"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useOrderStore } from "@/store/useOrderStore";
import { useUIStore } from "@/store/useUIStore";
import { ORDER_STATUS_SEQUENCE } from "@/data/orders";
import { OrderStatus } from "@/types";
import { formatINR } from "@/lib/utils";

export default function AdminOrderDetailPage() {
  const params = useParams<{ id: string }>();
  const orders = useOrderStore((s) => s.orders);
  const updateOrderStatus = useOrderStore((s) => s.updateOrderStatus);
  const addToast = useUIStore((s) => s.addToast);

  const order = orders.find(
    (o) => o.id === params?.id || o.orderNumber === params?.id
  );

  if (!order) {
    return (
      <div className="rounded-3xl border border-[#F7F3EC]/10 bg-[#151513] p-8 text-center">
        <p className="text-sm text-[#A6A198]">Order not found.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link
        href="/admin/orders"
        className="inline-flex items-center gap-2 text-xs text-[#A6A198] hover:text-[#FF6633]"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Orders
      </Link>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#F7F3EC]/10 bg-[#151513] p-6">
        <div>
          <span className="font-mono text-xs text-[#FF6633]">
            {order.orderNumber}
          </span>
          <h1 className="mt-1 font-display text-3xl font-extrabold text-[#F7F3EC]">
            {order.customerName}
          </h1>
          <p className="text-xs text-[#A6A198]">
            {order.customerEmail} • {order.customerPhone}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={order.status}
            onChange={(e) => {
              const st = e.target.value as OrderStatus;
              updateOrderStatus(order.id, st);
              addToast({
                title: "Status Updated",
                description: `${order.orderNumber} is now ${st}`,
                variant: "success",
              });
            }}
            className="rounded-xl border border-[#FF6633]/40 bg-[#0B0B0A] px-4 py-2.5 font-mono text-xs text-[#F7F3EC]"
          >
            {ORDER_STATUS_SEQUENCE.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-3xl border border-[#F7F3EC]/10 bg-[#151513] p-6 lg:col-span-7">
          <h2 className="font-display text-lg font-bold text-[#F7F3EC]">
            Items Ordered
          </h2>
          <div className="mt-4 space-y-3">
            {order.items.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between rounded-2xl bg-[#1C1B18] p-3.5"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-12 w-12 rounded-xl object-cover"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#F7F3EC]">
                      {item.quantity} × {item.name}
                    </p>
                    {item.customizationSummary && (
                      <p className="text-xs text-[#A6A198]">
                        {item.customizationSummary}
                      </p>
                    )}
                  </div>
                </div>
                <span className="font-mono text-sm font-semibold text-[#E9A23B]">
                  {formatINR(item.unitPrice * item.quantity)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4 rounded-3xl border border-[#F7F3EC]/10 bg-[#151513] p-6 lg:col-span-5">
          <h2 className="font-display text-lg font-bold text-[#F7F3EC]">
            Delivery &amp; Payment
          </h2>
          <div className="text-xs text-[#A6A198]">
            <p className="font-semibold text-[#F7F3EC]">{order.address.label}</p>
            <p className="mt-1">
              {order.address.street}, {order.address.city}, {order.address.state} —{" "}
              {order.address.pincode}
            </p>
          </div>
          <div className="space-y-2 border-t border-[#F7F3EC]/10 pt-4 text-xs text-[#A6A198]">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-mono text-[#F7F3EC]">{formatINR(order.subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax</span>
              <span className="font-mono text-[#F7F3EC]">{formatINR(order.tax)}</span>
            </div>
            <div className="flex justify-between">
              <span>Total</span>
              <span className="font-mono font-bold text-[#FF6633]">
                {formatINR(order.total)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
