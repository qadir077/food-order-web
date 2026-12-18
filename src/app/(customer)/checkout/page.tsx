"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "motion/react";
import {
  MapPin,
  Plus,
  Pencil,
  Trash2,
  Check,
  CreditCard,
  Smartphone,
  Banknote,
  Building2,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Tag,
  Loader2,
  ShoppingBag,
} from "lucide-react";
import { computeCartTotals, useCartStore } from "@/store/useCartStore";
import { useAuthStore } from "@/store/useAuthStore";
import { useCatalogStore } from "@/store/useCatalogStore";
import { useOrderStore } from "@/store/useOrderStore";
import { useUIStore } from "@/store/useUIStore";
import { addressSchema } from "@/validations";
import { Address, Order } from "@/types";
import { formatINR } from "@/lib/utils";
import { noirApi } from "@/services/mockApi";

type AddressValues = z.infer<typeof addressSchema>;
type Step = 1 | 2 | 3 | 4;

export default function CheckoutPage() {
  const items = useCartStore((s) => s.items);
  const couponCode = useCartStore((s) => s.couponCode);
  const applyCoupon = useCartStore((s) => s.applyCoupon);
  const removeCoupon = useCartStore((s) => s.removeCoupon);
  const clearCart = useCartStore((s) => s.clearCart);

  const user = useAuthStore((s) => s.user);
  const addresses = useAuthStore((s) => s.addresses);
  const selectedAddressId = useAuthStore((s) => s.selectedAddressId);
  const selectAddress = useAuthStore((s) => s.selectAddress);
  const addAddress = useAuthStore((s) => s.addAddress);
  const updateAddress = useAuthStore((s) => s.updateAddress);
  const deleteAddress = useAuthStore((s) => s.deleteAddress);

  const coupons = useCatalogStore((s) => s.coupons);
  const createOrder = useOrderStore((s) => s.createOrder);
  const addToast = useUIStore((s) => s.addToast);

  const [step, setStep] = useState<Step>(1);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);
  const [deliveryInstructions, setDeliveryInstructions] = useState("");
  const [promoInput, setPromoInput] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<Order["paymentMethod"]>("UPI");
  const [placingOrder, setPlacingOrder] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const totals = computeCartTotals(items, couponCode, coupons);
  const selectedAddress =
    addresses.find((a) => a.id === selectedAddressId) ?? addresses[0];

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AddressValues>({
    resolver: zodResolver(addressSchema),
  });

  const openNewAddress = () => {
    setEditingAddress(null);
    reset({
      label: "Home",
      recipientName: user?.fullName ?? "",
      phone: user?.phone ?? "",
      street: "",
      apartment: "",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "",
    });
    setShowAddressForm(true);
  };

  const openEditAddress = (addr: Address) => {
    setEditingAddress(addr);
    reset({
      label: addr.label,
      recipientName: addr.recipientName,
      phone: addr.phone,
      street: addr.street,
      apartment: addr.apartment ?? "",
      city: addr.city,
      state: addr.state,
      pincode: addr.pincode,
    });
    setShowAddressForm(true);
  };

  const onSaveAddress = (data: AddressValues) => {
    if (editingAddress) {
      updateAddress(editingAddress.id, data);
      addToast({ title: "Address Updated", variant: "success" });
    } else {
      addAddress({ ...data, isDefault: addresses.length === 0 });
      addToast({ title: "Address Saved", variant: "success" });
    }
    setShowAddressForm(false);
    setEditingAddress(null);
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      addToast({
        title: "Delivery Address Required",
        description: "Please add or select a delivery address.",
        variant: "error",
      });
      setStep(1);
      return;
    }

    setPlacingOrder(true);
    const created = createOrder({
      customerId: user?.id ?? "guest",
      customerName: selectedAddress.recipientName,
      customerEmail: user?.email ?? "guest@noirdining.in",
      customerPhone: selectedAddress.phone,
      items: items.map((i) => ({
        foodId: i.foodId,
        name: i.name,
        image: i.image,
        quantity: i.quantity,
        unitPrice: i.unitPrice,
        customizationSummary: [
          i.customization.size?.label,
          ...i.customization.addons.map((a) => a.label),
          ...i.customization.toppings.map((t) => t.label),
        ]
          .filter(Boolean)
          .join(" • "),
      })),
      subtotal: totals.subtotal,
      deliveryCharge: totals.deliveryCharge,
      tax: totals.tax,
      discount: totals.discount,
      couponCode: couponCode ?? undefined,
      total: totals.total,
      paymentMethod,
      address: selectedAddress,
      deliveryInstructions: deliveryInstructions.trim() || undefined,
    });

    await noirApi.orders.submitOrder(created);
    setPlacingOrder(false);
    setConfirmedOrder(created);
    clearCart();
    setStep(4);
  };

  if (items.length === 0 && step !== 4) {
    return (
      <div className="flex min-h-[80vh] flex-col items-center justify-center bg-[#0B0B0A] px-4 pt-28 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#F7F3EC]/10 bg-[#151513] text-[#FF6633]">
          <ShoppingBag className="h-7 w-7" />
        </div>
        <h1 className="mt-5 font-display text-3xl font-bold text-[#F7F3EC]">
          Nothing in Your Box to Checkout
        </h1>
        <p className="mt-2 text-sm text-[#A6A198]">
          Select dishes from our curated menu before proceeding to checkout.
        </p>
        <Link
          href="/menu"
          className="mt-6 rounded-full bg-[#FF6633] px-7 py-3.5 text-xs font-bold tracking-wider text-[#0B0B0A] uppercase"
        >
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0B0A] pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Stepper */}
        <div className="mb-10">
          <p className="font-mono text-[11px] tracking-[0.26em] text-[#FF6633] uppercase">
            NOIR Concierge Checkout
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-[#F7F3EC] sm:text-5xl">
            {step === 4 ? "ORDER CONFIRMED." : "COMPLETE YOUR ORDER."}
          </h1>

          <div className="mt-8 grid grid-cols-4 gap-2 sm:gap-4">
            {[
              { num: 1, label: "Delivery" },
              { num: 2, label: "Summary" },
              { num: 3, label: "Payment" },
              { num: 4, label: "Confirmed" },
            ].map((s) => {
              const active = step === s.num;
              const done = step > s.num;
              return (
                <div
                  key={s.num}
                  className={`rounded-2xl border px-3 py-3 transition sm:px-4 ${
                    active
                      ? "border-[#FF6633] bg-[#FF6633]/10"
                      : done
                      ? "border-emerald-500/40 bg-emerald-500/10"
                      : "border-[#F7F3EC]/10 bg-[#151513]"
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] font-bold uppercase ${
                      active
                        ? "text-[#FF6633]"
                        : done
                        ? "text-emerald-400"
                        : "text-[#A6A198]"
                    }`}
                  >
                    Step 0{s.num}
                  </span>
                  <p className="mt-0.5 text-xs font-semibold text-[#F7F3EC] sm:text-sm">
                    {s.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {/* STEP 1: DELIVERY INFORMATION */}
          {step === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              className="space-y-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-2xl font-bold text-[#F7F3EC]">
                  Select Delivery Address
                </h2>
                <button
                  type="button"
                  onClick={openNewAddress}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#FF6633]/50 bg-[#FF6633]/10 px-4 py-2 text-xs font-semibold text-[#FF6633] transition hover:bg-[#FF6633] hover:text-[#0B0B0A]"
                >
                  <Plus className="h-3.5 w-3.5" /> Add New Address
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {addresses.map((addr) => {
                  const isSelected = selectedAddress?.id === addr.id;
                  return (
                    <div
                      key={addr.id}
                      onClick={() => selectAddress(addr.id)}
                      className={`cursor-pointer rounded-3xl border p-5 transition ${
                        isSelected
                          ? "border-[#FF6633] bg-[#FF6633]/8"
                          : "border-[#F7F3EC]/10 bg-[#151513] hover:border-[#F7F3EC]/25"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-[#FF6633]" />
                          <span className="font-mono text-xs font-bold tracking-wider text-[#E9A23B] uppercase">
                            {addr.label}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              openEditAddress(addr);
                            }}
                            aria-label="Edit address"
                            className="rounded-lg p-1.5 text-[#A6A198] hover:bg-white/5 hover:text-[#F7F3EC]"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteAddress(addr.id);
                              addToast({ title: "Address Deleted", variant: "info" });
                            }}
                            aria-label="Delete address"
                            className="rounded-lg p-1.5 text-[#A6A198] hover:bg-white/5 hover:text-red-400"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      <p className="mt-3 text-sm font-semibold text-[#F7F3EC]">
                        {addr.recipientName} • {addr.phone}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#A6A198]">
                        {addr.street}
                        {addr.apartment ? `, ${addr.apartment}` : ""}, {addr.city},{" "}
                        {addr.state} — {addr.pincode}
                      </p>
                      {isSelected && (
                        <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#FF6633]">
                          <Check className="h-3.5 w-3.5" /> Delivering Here
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {showAddressForm && (
                <form
                  onSubmit={handleSubmit(onSaveAddress)}
                  className="rounded-3xl border border-[#F7F3EC]/15 bg-[#1C1B18] p-6"
                >
                  <h3 className="font-display text-lg font-bold text-[#F7F3EC]">
                    {editingAddress ? "Edit Address" : "New Delivery Address"}
                  </h3>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="text-xs text-[#A6A198]">Label</label>
                      <input
                        {...register("label")}
                        placeholder="Home / Studio"
                        className="mt-1 w-full rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-3.5 py-2.5 text-sm text-[#F7F3EC]"
                      />
                      {errors.label && (
                        <p className="mt-1 text-xs text-red-400">{errors.label.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="text-xs text-[#A6A198]">Recipient Name</label>
                      <input
                        {...register("recipientName")}
                        className="mt-1 w-full rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-3.5 py-2.5 text-sm text-[#F7F3EC]"
                      />
                      {errors.recipientName && (
                        <p className="mt-1 text-xs text-red-400">
                          {errors.recipientName.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="text-xs text-[#A6A198]">Phone</label>
                      <input
                        {...register("phone")}
                        className="mt-1 w-full rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-3.5 py-2.5 text-sm text-[#F7F3EC]"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-400">{errors.phone.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="text-xs text-[#A6A198]">6-Digit Pincode</label>
                      <input
                        {...register("pincode")}
                        placeholder="400050"
                        className="mt-1 w-full rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-3.5 py-2.5 text-sm text-[#F7F3EC]"
                      />
                      {errors.pincode && (
                        <p className="mt-1 text-xs text-red-400">{errors.pincode.message}</p>
                      )}
                    </div>
                    <div className="sm:col-span-2">
                      <label className="text-xs text-[#A6A198]">Street Address</label>
                      <input
                        {...register("street")}
                        className="mt-1 w-full rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-3.5 py-2.5 text-sm text-[#F7F3EC]"
                      />
                      {errors.street && (
                        <p className="mt-1 text-xs text-red-400">{errors.street.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="text-xs text-[#A6A198]">
                        Apartment / Landmark (Optional)
                      </label>
                      <input
                        {...register("apartment")}
                        className="mt-1 w-full rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-3.5 py-2.5 text-sm text-[#F7F3EC]"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs text-[#A6A198]">City</label>
                        <input
                          {...register("city")}
                          className="mt-1 w-full rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-3.5 py-2.5 text-sm text-[#F7F3EC]"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-[#A6A198]">State</label>
                        <input
                          {...register("state")}
                          className="mt-1 w-full rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-3.5 py-2.5 text-sm text-[#F7F3EC]"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="mt-5 flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setShowAddressForm(false)}
                      className="rounded-full border border-[#F7F3EC]/15 px-5 py-2 text-xs text-[#A6A198]"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="rounded-full bg-[#FF6633] px-6 py-2 text-xs font-bold text-[#0B0B0A] uppercase"
                    >
                      Save Address
                    </button>
                  </div>
                </form>
              )}

              <div>
                <label className="block font-mono text-xs tracking-wider text-[#A6A198] uppercase">
                  Delivery Instructions (Optional)
                </label>
                <textarea
                  rows={2}
                  value={deliveryInstructions}
                  onChange={(e) => setDeliveryInstructions(e.target.value)}
                  placeholder="Call on arrival, leave with building security, no cutlery needed..."
                  className="mt-2 w-full rounded-2xl border border-[#F7F3EC]/12 bg-[#151513] px-4 py-3 text-sm text-[#F7F3EC] placeholder:text-[#A6A198] focus:border-[#FF6633] focus:outline-none"
                />
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  disabled={!selectedAddress}
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF6633] px-8 py-4 text-xs font-bold tracking-[0.2em] text-[#0B0B0A] uppercase disabled:opacity-50"
                >
                  Continue to Summary <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 2: ORDER SUMMARY */}
          {step === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              className="grid gap-8 lg:grid-cols-12"
            >
              <div className="space-y-4 lg:col-span-7">
                <h2 className="font-display text-2xl font-bold text-[#F7F3EC]">
                  Review Your Tasting Box
                </h2>
                {items.map((item) => (
                  <div
                    key={item.cartItemId}
                    className="flex items-center gap-4 rounded-2xl border border-[#F7F3EC]/10 bg-[#151513] p-4"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-16 w-16 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-[#F7F3EC]">
                        {item.quantity} × {item.name}
                      </p>
                      <p className="truncate text-xs text-[#A6A198]">
                        {[
                          item.customization.size?.label,
                          ...item.customization.addons.map((a) => a.label),
                          ...item.customization.toppings.map((t) => t.label),
                        ]
                          .filter(Boolean)
                          .join(" • ") || "Standard preparation"}
                      </p>
                    </div>
                    <span className="font-mono text-sm font-bold text-[#E9A23B]">
                      {formatINR(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                ))}

                {selectedAddress && (
                  <div className="rounded-2xl border border-[#F7F3EC]/10 bg-[#151513] p-4">
                    <p className="font-mono text-[10px] tracking-wider text-[#FF6633] uppercase">
                      Delivering To ({selectedAddress.label})
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#F7F3EC]">
                      {selectedAddress.recipientName} • {selectedAddress.phone}
                    </p>
                    <p className="text-xs text-[#A6A198]">
                      {selectedAddress.street}, {selectedAddress.city} —{" "}
                      {selectedAddress.pincode}
                    </p>
                  </div>
                )}
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-3xl border border-[#F7F3EC]/12 bg-[#151513] p-6">
                  <h3 className="font-display text-xl font-bold text-[#F7F3EC]">
                    Price Breakdown
                  </h3>

                  <div className="mt-4 flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#A6A198]" />
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="NOIR10 / WELCOME15"
                        className="w-full rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] py-2.5 pl-9 pr-3 font-mono text-xs text-[#F7F3EC]"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const res = applyCoupon(promoInput, coupons);
                        addToast({
                          title: res.ok ? "Applied" : "Error",
                          description: res.message,
                          variant: res.ok ? "success" : "error",
                        });
                        if (res.ok) setPromoInput("");
                      }}
                      className="rounded-xl border border-[#FF6633]/50 px-4 text-xs font-semibold text-[#FF6633]"
                    >
                      Apply
                    </button>
                  </div>

                  {couponCode && (
                    <div className="mt-3 flex items-center justify-between text-xs text-[#E9A23B]">
                      <span>Coupon: {couponCode}</span>
                      <button type="button" onClick={removeCoupon} className="underline">
                        Remove
                      </button>
                    </div>
                  )}

                  <div className="mt-5 space-y-2.5 border-t border-[#F7F3EC]/10 pt-4 text-sm text-[#A6A198]">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="font-mono text-[#F7F3EC]">
                        {formatINR(totals.subtotal)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Delivery</span>
                      <span className="font-mono text-[#F7F3EC]">
                        {totals.deliveryCharge === 0
                          ? "FREE"
                          : formatINR(totals.deliveryCharge)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Tax (5% GST)</span>
                      <span className="font-mono text-[#F7F3EC]">
                        {formatINR(totals.tax)}
                      </span>
                    </div>
                    {totals.discount > 0 && (
                      <div className="flex justify-between text-[#E9A23B]">
                        <span>Discount</span>
                        <span className="font-mono">-{formatINR(totals.discount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between border-t border-[#F7F3EC]/10 pt-3 text-base font-bold text-[#F7F3EC]">
                      <span>Total</span>
                      <span className="font-mono text-xl text-[#FF6633]">
                        {formatINR(totals.total)}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 flex gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center justify-center gap-1 rounded-full border border-[#F7F3EC]/15 px-5 py-3.5 text-xs font-semibold text-[#F7F3EC]"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" /> Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#FF6633] py-3.5 text-xs font-bold tracking-wider text-[#0B0B0A] uppercase"
                    >
                      Payment <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 3: PAYMENT SELECTION */}
          {step === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              className="mx-auto max-w-2xl rounded-3xl border border-[#F7F3EC]/12 bg-[#151513] p-6 sm:p-8"
            >
              <h2 className="font-display text-2xl font-bold text-[#F7F3EC]">
                Select Payment Method
              </h2>
              <p className="mt-1 text-xs text-[#A6A198]">
                Demo UI only — no live payment gateway is charged.
              </p>

              <div className="mt-6 space-y-3">
                {[
                  {
                    id: "UPI" as const,
                    title: "UPI Instant Pay",
                    sub: "GPay, PhonePe, Paytm, BHIM",
                    icon: Smartphone,
                  },
                  {
                    id: "Card" as const,
                    title: "Credit / Debit Card",
                    sub: "Visa, Mastercard, RuPay, Amex",
                    icon: CreditCard,
                  },
                  {
                    id: "NetBanking" as const,
                    title: "NetBanking",
                    sub: "HDFC, ICICI, SBI, Axis",
                    icon: Building2,
                  },
                  {
                    id: "COD" as const,
                    title: "Cash on Delivery (COD)",
                    sub: "Pay via cash or UPI at your doorstep",
                    icon: Banknote,
                  },
                ].map((opt) => {
                  const Icon = opt.icon;
                  const active = paymentMethod === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPaymentMethod(opt.id)}
                      className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition ${
                        active
                          ? "border-[#FF6633] bg-[#FF6633]/10"
                          : "border-[#F7F3EC]/10 bg-[#0B0B0A] hover:border-[#F7F3EC]/25"
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1C1B18] text-[#FF6633]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-[#F7F3EC]">
                            {opt.title}
                          </p>
                          <p className="text-xs text-[#A6A198]">{opt.sub}</p>
                        </div>
                      </div>
                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                          active
                            ? "border-[#FF6633] bg-[#FF6633] text-[#0B0B0A]"
                            : "border-[#F7F3EC]/25"
                        }`}
                      >
                        {active && <Check className="h-3 w-3" />}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 flex items-center justify-between rounded-2xl bg-[#0B0B0A] px-5 py-4">
                <span className="text-sm text-[#A6A198]">Amount Due</span>
                <span className="font-mono text-2xl font-bold text-[#FF6633]">
                  {formatINR(totals.total)}
                </span>
              </div>

              <div className="mt-6 flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-1 rounded-full border border-[#F7F3EC]/15 px-6 py-4 text-xs font-semibold text-[#F7F3EC]"
                >
                  <ArrowLeft className="h-4 w-4" /> Back
                </button>
                <button
                  type="button"
                  disabled={placingOrder}
                  onClick={handlePlaceOrder}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#FF6633] py-4 text-xs font-bold tracking-[0.2em] text-[#0B0B0A] uppercase disabled:opacity-60"
                >
                  {placingOrder ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Confirming with Kitchen...
                    </>
                  ) : (
                    <>Place Order — {formatINR(totals.total)}</>
                  )}
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 4: CONFIRMATION */}
          {step === 4 && confirmedOrder && (
            <motion.div
              key="step-4"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45 }}
              className="mx-auto max-w-2xl rounded-3xl border border-emerald-500/30 bg-[#151513] p-8 text-center sm:p-12"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
                className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400"
              >
                <CheckCircle2 className="h-10 w-10" />
              </motion.div>

              <p className="mt-6 font-mono text-xs tracking-[0.24em] text-[#E9A23B] uppercase">
                Ticket Sent to the Pass
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[#F7F3EC] sm:text-4xl">
                Thank You, {confirmedOrder.customerName.split(" ")[0]}.
              </h2>
              <p className="mt-3 text-sm text-[#A6A198]">
                Order <span className="font-mono font-bold text-[#F7F3EC]">{confirmedOrder.orderNumber}</span> is confirmed. Estimated dispatch in{" "}
                <strong className="text-[#FF6633]">{confirmedOrder.estimatedDelivery}</strong>.
              </p>

              <div className="mt-8 rounded-2xl border border-[#F7F3EC]/10 bg-[#0B0B0A] p-5 text-left text-xs">
                <div className="flex justify-between text-[#A6A198]">
                  <span>Payment Method</span>
                  <span className="font-mono text-[#F7F3EC]">
                    {confirmedOrder.paymentMethod} ({confirmedOrder.paymentStatus})
                  </span>
                </div>
                <div className="mt-2 flex justify-between text-[#A6A198]">
                  <span>Total Paid / Due</span>
                  <span className="font-mono font-bold text-[#E9A23B]">
                    {formatINR(confirmedOrder.total)}
                  </span>
                </div>
              </div>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href={`/orders/${confirmedOrder.orderNumber}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF6633] px-7 py-4 text-xs font-bold tracking-[0.18em] text-[#0B0B0A] uppercase"
                >
                  Track Live Order <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/menu"
                  className="inline-flex items-center justify-center rounded-full border border-[#F7F3EC]/20 px-7 py-4 text-xs font-bold tracking-[0.18em] text-[#F7F3EC] uppercase"
                >
                  Back to Menu
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
