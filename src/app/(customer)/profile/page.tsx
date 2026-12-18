"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "motion/react";
import {
  User,
  MapPin,
  Package,
  Heart,
  Lock,
  LogOut,
  Plus,
  Trash2,
  Pencil,
  Check,
  ArrowRight,
  Loader2,
} from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";
import { useOrderStore } from "@/store/useOrderStore";
import { useWishlistStore } from "@/store/useWishlistStore";
import { useCatalogStore } from "@/store/useCatalogStore";
import { useUIStore } from "@/store/useUIStore";
import { addressSchema, changePasswordSchema, profileSchema } from "@/validations";
import { noirApi } from "@/services/mockApi";
import { formatINR, formatShortDate } from "@/lib/utils";
import { FoodCard } from "@/components/food/FoodCard";
import { Address } from "@/types";

type Tab = "profile" | "addresses" | "orders" | "wishlist" | "password";
type ProfileValues = z.infer<typeof profileSchema>;
type AddressValues = z.infer<typeof addressSchema>;
type PwdValues = z.infer<typeof changePasswordSchema>;

export default function ProfilePage() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const addresses = useAuthStore((s) => s.addresses);
  const updateProfile = useAuthStore((s) => s.updateProfile);
  const addAddress = useAuthStore((s) => s.addAddress);
  const updateAddress = useAuthStore((s) => s.updateAddress);
  const deleteAddress = useAuthStore((s) => s.deleteAddress);
  const logout = useAuthStore((s) => s.logout);

  const orders = useOrderStore((s) => s.orders);
  const wishlistIds = useWishlistStore((s) => s.ids);
  const foods = useCatalogStore((s) => s.foods);
  const addToast = useUIStore((s) => s.addToast);

  const [activeTab, setActiveTab] = useState<Tab>("profile");
  const [showAddrForm, setShowAddrForm] = useState(false);
  const [editingAddr, setEditingAddr] = useState<Address | null>(null);
  const [pwdLoading, setPwdLoading] = useState(false);

  const profileForm = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    values: {
      fullName: user?.fullName ?? "",
      email: user?.email ?? "",
      phone: user?.phone ?? "",
    },
  });

  const addrForm = useForm<AddressValues>({
    resolver: zodResolver(addressSchema),
  });

  const pwdForm = useForm<PwdValues>({
    resolver: zodResolver(changePasswordSchema),
  });

  if (!isAuthenticated || !user) {
    return (
      <div className="flex min-h-[80vh] flex-col items-center justify-center bg-[#0B0B0A] px-4 pt-28 text-center">
        <h1 className="font-display text-3xl font-extrabold text-[#F7F3EC]">
          Sign In to Access Your Account
        </h1>
        <p className="mt-2 max-w-md text-sm text-[#A6A198]">
          View saved addresses, manage your wishlist, and inspect live order dispatches.
        </p>
        <div className="mt-6 flex gap-3">
          <Link
            href="/login"
            className="rounded-full bg-[#FF6633] px-7 py-3.5 text-xs font-bold text-[#0B0B0A] uppercase"
          >
            Sign In
          </Link>
          <Link
            href="/register"
            className="rounded-full border border-[#F7F3EC]/20 px-7 py-3.5 text-xs font-bold text-[#F7F3EC] uppercase"
          >
            Create Account
          </Link>
        </div>
      </div>
    );
  }

  const savedFoods = foods.filter((f) => wishlistIds.includes(f.id));

  const onSaveProfile = (data: ProfileValues) => {
    updateProfile(data);
    addToast({
      title: "Profile Saved",
      description: "Your NOIR member details have been updated.",
      variant: "success",
    });
  };

  const onSaveAddress = (data: AddressValues) => {
    if (editingAddr) {
      updateAddress(editingAddr.id, data);
      addToast({ title: "Address Updated", variant: "success" });
    } else {
      addAddress({ ...data, isDefault: addresses.length === 0 });
      addToast({ title: "Address Added", variant: "success" });
    }
    setShowAddrForm(false);
    setEditingAddr(null);
  };

  const onChangePassword = async (data: PwdValues) => {
    setPwdLoading(true);
    const res = await noirApi.auth.changePassword(data.currentPassword);
    setPwdLoading(false);
    addToast({
      title: res.ok ? "Security Updated" : "Error",
      description: res.message,
      variant: res.ok ? "success" : "error",
    });
    if (res.ok) pwdForm.reset();
  };

  const handleLogout = () => {
    logout();
    addToast({ title: "Signed Out", description: "See you soon.", variant: "info" });
    router.push("/login");
  };

  const tabs: Array<{ id: Tab; label: string; icon: typeof User }> = [
    { id: "profile", label: "Profile", icon: User },
    { id: "addresses", label: "Addresses", icon: MapPin },
    { id: "orders", label: "My Orders", icon: Package },
    { id: "wishlist", label: "Wishlist", icon: Heart },
    { id: "password", label: "Security", icon: Lock },
  ];

  return (
    <div className="min-h-screen bg-[#0B0B0A] pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Account Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#F7F3EC]/10 pb-8 sm:flex-row sm:items-end">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#FF6633]/50 bg-[#151513] font-display text-2xl font-extrabold text-[#FF6633]">
              {user.fullName
                .split(" ")
                .map((n) => n[0])
                .join("")
                .slice(0, 2)}
            </div>
            <div>
              <span className="rounded-full bg-[#E9A23B]/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#E9A23B] uppercase">
                {user.status} Member
              </span>
              <h1 className="mt-1 font-display text-3xl font-extrabold text-[#F7F3EC]">
                {user.fullName}
              </h1>
              <p className="text-xs text-[#A6A198]">{user.email}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 self-start rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2.5 text-xs font-semibold text-red-300 transition hover:bg-red-500/20 sm:self-auto"
          >
            <LogOut className="h-3.5 w-3.5" /> Logout
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold tracking-wider uppercase transition ${
                  active
                    ? "bg-[#FF6633] text-[#0B0B0A]"
                    : "border border-[#F7F3EC]/12 bg-[#151513] text-[#A6A198] hover:text-[#F7F3EC]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mt-8"
        >
          {/* PROFILE TAB */}
          {activeTab === "profile" && (
            <form
              onSubmit={profileForm.handleSubmit(onSaveProfile)}
              className="max-w-2xl rounded-3xl border border-[#F7F3EC]/10 bg-[#151513] p-6 sm:p-8"
            >
              <h2 className="font-display text-2xl font-bold text-[#F7F3EC]">
                Edit Profile
              </h2>
              <div className="mt-6 space-y-4">
                <div>
                  <label className="text-xs text-[#A6A198]">Full Name</label>
                  <input
                    {...profileForm.register("fullName")}
                    className="mt-1.5 w-full rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-4 py-3 text-sm text-[#F7F3EC]"
                  />
                  {profileForm.formState.errors.fullName && (
                    <p className="mt-1 text-xs text-red-400">
                      {profileForm.formState.errors.fullName.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="text-xs text-[#A6A198]">Email</label>
                  <input
                    type="email"
                    {...profileForm.register("email")}
                    className="mt-1.5 w-full rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-4 py-3 text-sm text-[#F7F3EC]"
                  />
                </div>
                <div>
                  <label className="text-xs text-[#A6A198]">Phone</label>
                  <input
                    {...profileForm.register("phone")}
                    className="mt-1.5 w-full rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-4 py-3 text-sm text-[#F7F3EC]"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#FF6633] px-7 py-3 text-xs font-bold text-[#0B0B0A] uppercase"
              >
                <Check className="h-4 w-4" /> Save Changes
              </button>
            </form>
          )}

          {/* ADDRESSES TAB */}
          {activeTab === "addresses" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl font-bold text-[#F7F3EC]">
                  Saved Addresses
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    setEditingAddr(null);
                    addrForm.reset({
                      label: "Home",
                      recipientName: user.fullName,
                      phone: user.phone,
                      street: "",
                      apartment: "",
                      city: "Mumbai",
                      state: "Maharashtra",
                      pincode: "",
                    });
                    setShowAddrForm(true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#FF6633] px-5 py-2.5 text-xs font-bold text-[#0B0B0A] uppercase"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Address
                </button>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {addresses.map((addr) => (
                  <div
                    key={addr.id}
                    className="rounded-3xl border border-[#F7F3EC]/10 bg-[#151513] p-5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-[#E9A23B] uppercase">
                        {addr.label}
                      </span>
                      <div className="flex gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingAddr(addr);
                            addrForm.reset(addr);
                            setShowAddrForm(true);
                          }}
                          className="rounded-lg p-1.5 text-[#A6A198] hover:text-[#F7F3EC]"
                          aria-label="Edit address"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            deleteAddress(addr.id);
                            addToast({ title: "Address Deleted", variant: "info" });
                          }}
                          className="rounded-lg p-1.5 text-[#A6A198] hover:text-red-400"
                          aria-label="Delete address"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="mt-3 text-sm font-semibold text-[#F7F3EC]">
                      {addr.recipientName} • {addr.phone}
                    </p>
                    <p className="mt-1 text-xs text-[#A6A198]">
                      {addr.street}
                      {addr.apartment ? `, ${addr.apartment}` : ""}, {addr.city},{" "}
                      {addr.state} — {addr.pincode}
                    </p>
                  </div>
                ))}
              </div>

              {showAddrForm && (
                <form
                  onSubmit={addrForm.handleSubmit(onSaveAddress)}
                  className="rounded-3xl border border-[#F7F3EC]/15 bg-[#1C1B18] p-6"
                >
                  <h3 className="font-display text-lg font-bold text-[#F7F3EC]">
                    {editingAddr ? "Edit Address" : "New Address"}
                  </h3>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <input
                      {...addrForm.register("label")}
                      placeholder="Label (Home / Studio)"
                      className="rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-3.5 py-2.5 text-sm text-[#F7F3EC]"
                    />
                    <input
                      {...addrForm.register("recipientName")}
                      placeholder="Recipient Name"
                      className="rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-3.5 py-2.5 text-sm text-[#F7F3EC]"
                    />
                    <input
                      {...addrForm.register("phone")}
                      placeholder="Phone"
                      className="rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-3.5 py-2.5 text-sm text-[#F7F3EC]"
                    />
                    <input
                      {...addrForm.register("pincode")}
                      placeholder="6-Digit Pincode"
                      className="rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-3.5 py-2.5 text-sm text-[#F7F3EC]"
                    />
                    <input
                      {...addrForm.register("street")}
                      placeholder="Street Address"
                      className="rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-3.5 py-2.5 text-sm text-[#F7F3EC] sm:col-span-2"
                    />
                    <input
                      {...addrForm.register("city")}
                      placeholder="City"
                      className="rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-3.5 py-2.5 text-sm text-[#F7F3EC]"
                    />
                    <input
                      {...addrForm.register("state")}
                      placeholder="State"
                      className="rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-3.5 py-2.5 text-sm text-[#F7F3EC]"
                    />
                  </div>
                  <div className="mt-4 flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setShowAddrForm(false)}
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
            </div>
          )}

          {/* ORDERS TAB */}
          {activeTab === "orders" && (
            <div className="space-y-4">
              {orders.map((order) => (
                <Link
                  key={order.id}
                  href={`/orders/${order.orderNumber}`}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#F7F3EC]/10 bg-[#151513] p-5 transition hover:border-[#FF6633]/50"
                >
                  <div>
                    <p className="font-mono text-sm font-bold text-[#F7F3EC]">
                      {order.orderNumber}
                    </p>
                    <p className="text-xs text-[#A6A198]">
                      {formatShortDate(order.createdAt)} • {order.items.length} items
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="rounded-full bg-[#E9A23B]/15 px-3 py-1 font-mono text-[11px] text-[#E9A23B]">
                      {order.status}
                    </span>
                    <span className="font-mono text-sm font-bold text-[#F7F3EC]">
                      {formatINR(order.total)}
                    </span>
                    <ArrowRight className="h-4 w-4 text-[#FF6633]" />
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* WISHLIST TAB */}
          {activeTab === "wishlist" && (
            <div>
              {savedFoods.length === 0 ? (
                <p className="text-sm text-[#A6A198]">
                  Your wishlist is currently empty.
                </p>
              ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {savedFoods.map((f, idx) => (
                    <FoodCard key={f.id} food={f} index={idx} />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* CHANGE PASSWORD TAB */}
          {activeTab === "password" && (
            <form
              onSubmit={pwdForm.handleSubmit(onChangePassword)}
              className="max-w-lg rounded-3xl border border-[#F7F3EC]/10 bg-[#151513] p-6 sm:p-8"
            >
              <h2 className="font-display text-2xl font-bold text-[#F7F3EC]">
                Change Password
              </h2>
              <div className="mt-6 space-y-4">
                <div>
                  <label className="text-xs text-[#A6A198]">
                    Current Password
                  </label>
                  <input
                    type="password"
                    {...pwdForm.register("currentPassword")}
                    className="mt-1.5 w-full rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-4 py-3 text-sm text-[#F7F3EC]"
                  />
                  {pwdForm.formState.errors.currentPassword && (
                    <p className="mt-1 text-xs text-red-400">
                      {pwdForm.formState.errors.currentPassword.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="text-xs text-[#A6A198]">New Password</label>
                  <input
                    type="password"
                    {...pwdForm.register("newPassword")}
                    className="mt-1.5 w-full rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-4 py-3 text-sm text-[#F7F3EC]"
                  />
                  {pwdForm.formState.errors.newPassword && (
                    <p className="mt-1 text-xs text-red-400">
                      {pwdForm.formState.errors.newPassword.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="text-xs text-[#A6A198]">
                    Confirm New Password
                  </label>
                  <input
                    type="password"
                    {...pwdForm.register("confirmPassword")}
                    className="mt-1.5 w-full rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-4 py-3 text-sm text-[#F7F3EC]"
                  />
                  {pwdForm.formState.errors.confirmPassword && (
                    <p className="mt-1 text-xs text-red-400">
                      {pwdForm.formState.errors.confirmPassword.message}
                    </p>
                  )}
                </div>
              </div>
              <button
                type="submit"
                disabled={pwdLoading}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#FF6633] px-7 py-3 text-xs font-bold text-[#0B0B0A] uppercase"
              >
                {pwdLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  "Update Password"
                )}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
