"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowLeft,
  Check,
  Clock,
  MapPin,
  RefreshCw,
  Utensils,
  Bike,
  CheckCircle2,
  Receipt,
} from "lucide-react";
import { useOrderStore } from "@/store/useOrderStore";
import { useUIStore } from "@/store/useUIStore";
import { ORDER_STATUS_SEQUENCE } from "@/data/orders";
import { formatINR } from "@/lib/utils";

export default function OrderTrackingDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id ?? "";
  const orders = useOrderStore((s) => s.orders);
  const advanceOrderStatus = useOrderStore((s) => s.advanceOrderStatus);
  const addToast = useUIStore((s) => s.addToast);

  const order = orders.find(
    (o) =>
      o.id === id ||
      o.orderNumber.toLowerCase() === decodeURIComponent(id).toLowerCase()
  );

  if (!order) {
    return (
      <div className="flex min-h-[75vh] flex-col items-center justify-center bg-[#0B0B0A] px-4 pt-28 text-center">
        <h1 className="font-display text-3xl font-bold text-[#F7F3EC]">
          Order Not Found
        </h1>
        <p className="mt-2 text-sm text-[#A6A198]">
          We couldn&apos;t locate order &ldquo;{id}&rdquo;. Try NOIR-8492 or NOIR-8471.
        </p>
        <Link
          href="/orders"
          className="mt-6 rounded-full bg-[#FF6633] px-6 py-3 text-xs font-bold text-[#0B0B0A] uppercase"
        >
          View All Orders
        </Link>
      </div>
    );
  }

  const currentIdx = ORDER_STATUS_SEQUENCE.indexOf(order.status);
  const progressPct = Math.round(
    (currentIdx / (ORDER_STATUS_SEQUENCE.length - 1)) * 100
  );

  const handleSimulateNext = () => {
    const next = advanceOrderStatus(order.id);
    if (next) {
      addToast({
        title: "Kitchen Status Updated",
        description: `${order.orderNumber} is now ${next}`,
        variant: "success",
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B0A] pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/orders"
            className="inline-flex items-center gap-2 text-xs font-medium tracking-wider text-[#A6A198] uppercase hover:text-[#FF6633]"
          >
            <ArrowLeft className="h-4 w-4" /> All Orders
          </Link>

          {order.status !== "Delivered" && (
            <button
              type="button"
              onClick={handleSimulateNext}
              className="inline-flex items-center gap-2 rounded-full border border-[#E9A23B]/40 bg-[#E9A23B]/10 px-4 py-2 font-mono text-[11px] font-semibold text-[#E9A23B] uppercase transition hover:bg-[#E9A23B] hover:text-[#0B0B0A]"
            >
              <RefreshCw className="h-3.5 w-3.5" /> Simulate Next Stage
            </button>
          )}
        </div>

        {/* Hero Status Card */}
        <div className="mt-6 rounded-3xl border border-[#F7F3EC]/12 bg-[#151513] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <span className="font-mono text-xs tracking-[0.22em] text-[#FF6633] uppercase">
                Order {order.orderNumber}
              </span>
              <h1 className="mt-2 font-display text-3xl font-extrabold text-[#F7F3EC] sm:text-4xl">
                {order.status === "Delivered"
                  ? "DELIVERED TO YOUR TABLE."
                  : `${order.status.toUpperCase()}.`}
              </h1>
              <p className="mt-1.5 flex items-center gap-2 text-sm text-[#A6A198]">
                <Clock className="h-4 w-4 text-[#E9A23B]" />
                {order.status === "Delivered"
                  ? order.estimatedDelivery
                  : `Estimated Arrival: ${order.estimatedDelivery}`}
              </p>
            </div>

            <div className="rounded-2xl border border-[#F7F3EC]/10 bg-[#0B0B0A] px-5 py-4 text-left sm:text-right">
              <span className="font-mono text-[10px] tracking-wider text-[#A6A198] uppercase">
                Progress
              </span>
              <p className="font-mono text-2xl font-bold text-[#E9A23B]">
                {progressPct}%
              </p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-6 h-2 overflow-hidden rounded-full bg-[#0B0B0A]">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="h-full rounded-full bg-gradient-to-r from-[#FF6633] to-[#E9A23B]"
            />
          </div>

          {/* Animated 6-Step Vertical Timeline */}
          <div className="mt-10 space-y-5">
            {order.timeline.map((step, idx) => {
              const isCurrent = idx === currentIdx && order.status !== "Delivered";
              const completed = step.completed;
              const StepIcon =
                idx === 2
                  ? Utensils
                  : idx === 4
                  ? Bike
                  : idx === 5
                  ? CheckCircle2
                  : Check;

              return (
                <motion.div
                  key={step.status}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="relative flex gap-4"
                >
                  {idx < order.timeline.length - 1 && (
                    <div
                      className={`absolute left-[17px] top-10 h-[calc(100%-8px)] w-[2px] ${
                        idx < currentIdx ? "bg-[#FF6633]" : "bg-[#F7F3EC]/10"
                      }`}
                    />
                  )}

                  <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center">
                    {isCurrent && (
                      <span className="absolute inset-0 animate-ping rounded-full bg-[#FF6633]/40" />
                    )}
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full border ${
                        completed
                          ? "border-[#FF6633] bg-[#FF6633] text-[#0B0B0A]"
                          : "border-[#F7F3EC]/15 bg-[#0B0B0A] text-[#A6A198]"
                      }`}
                    >
                      <StepIcon className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="flex-1 pb-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p
                        className={`font-display text-base font-bold ${
                          completed ? "text-[#F7F3EC]" : "text-[#A6A198]"
                        }`}
                      >
                        {step.status}
                      </p>
                      <span className="font-mono text-xs text-[#A6A198]">
                        {step.timestamp}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[#A6A198]">{step.note}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Details Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-12">
          <div className="rounded-3xl border border-[#F7F3EC]/10 bg-[#151513] p-6 md:col-span-7">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[#F7F3EC]">
              <Receipt className="h-4 w-4 text-[#FF6633]" /> Dishes Ordered
            </h2>
            <div className="mt-4 space-y-3">
              {order.items.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3.5 rounded-2xl bg-[#1C1B18] p-3"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-14 w-14 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-[#F7F3EC]">
                      {item.quantity} × {item.name}
                    </p>
                    {item.customizationSummary && (
                      <p className="truncate text-xs text-[#A6A198]">
                        {item.customizationSummary}
                      </p>
                    )}
                  </div>
                  <span className="font-mono text-sm font-semibold text-[#E9A23B]">
                    {formatINR(item.unitPrice * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 space-y-2 border-t border-[#F7F3EC]/10 pt-4 text-xs text-[#A6A198]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-mono text-[#F7F3EC]">
                  {formatINR(order.subtotal)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Delivery</span>
                <span className="font-mono text-[#F7F3EC]">
                  {order.deliveryCharge === 0
                    ? "FREE"
                    : formatINR(order.deliveryCharge)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>GST (5%)</span>
                <span className="font-mono text-[#F7F3EC]">
                  {formatINR(order.tax)}
                </span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-[#E9A23B]">
                  <span>Discount ({order.couponCode})</span>
                  <span className="font-mono">-{formatINR(order.discount)}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-[#F7F3EC]/10 pt-2 text-sm font-bold text-[#F7F3EC]">
                <span>Total ({order.paymentMethod})</span>
                <span className="font-mono text-base text-[#FF6633]">
                  {formatINR(order.total)}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-6 md:col-span-5">
            <div className="rounded-3xl border border-[#F7F3EC]/10 bg-[#151513] p-6">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[#F7F3EC]">
                <MapPin className="h-4 w-4 text-[#FF6633]" /> Delivery Details
              </h2>
              <p className="mt-4 text-sm font-semibold text-[#F7F3EC]">
                {order.address.recipientName}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#A6A198]">
                {order.address.street}
                {order.address.apartment ? `, ${order.address.apartment}` : ""},{" "}
                {order.address.city}, {order.address.state} —{" "}
                {order.address.pincode}
              </p>
              <p className="mt-2 font-mono text-xs text-[#E9A23B]">
                {order.customerPhone}
              </p>
              {order.deliveryInstructions && (
                <div className="mt-4 rounded-xl bg-[#0B0B0A] p-3 text-xs text-[#A6A198]">
                  <strong className="text-[#F7F3EC]">Note:</strong>{" "}
                  {order.deliveryInstructions}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
