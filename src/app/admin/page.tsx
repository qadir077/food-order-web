"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  CartesianGrid,
} from "recharts";
import {
  IndianRupee,
  ShoppingBag,
  Users,
  UtensilsCrossed,
  ArrowUpRight,
} from "lucide-react";
import { useCatalogStore } from "@/store/useCatalogStore";
import { useOrderStore } from "@/store/useOrderStore";
import { formatINR } from "@/lib/utils";

const REVENUE_SERIES = [
  { day: "Mon", revenue: 42800, orders: 36 },
  { day: "Tue", revenue: 48200, orders: 41 },
  { day: "Wed", revenue: 51900, orders: 44 },
  { day: "Thu", revenue: 64100, orders: 52 },
  { day: "Fri", revenue: 88400, orders: 74 },
  { day: "Sat", revenue: 112600, orders: 93 },
  { day: "Sun", revenue: 97500, orders: 81 },
];

const CATEGORY_SALES = [
  { name: "Burgers", sales: 148000 },
  { name: "Pizza", sales: 124000 },
  { name: "Asian", sales: 112000 },
  { name: "Indian", sales: 96000 },
  { name: "Pasta", sales: 68000 },
  { name: "Desserts", sales: 54000 },
];

export default function AdminDashboardPage() {
  const foods = useCatalogStore((s) => s.foods);
  const users = useCatalogStore((s) => s.users);
  const orders = useOrderStore((s) => s.orders);

  const liveRevenue = orders.reduce((sum, o) => sum + o.total, 0) + 505500;

  const kpis = [
    {
      label: "Weekly Revenue",
      value: formatINR(liveRevenue),
      delta: "+18.4% vs last wk",
      icon: IndianRupee,
    },
    {
      label: "Active & Past Orders",
      value: String(orders.length + 416),
      delta: `${orders.filter((o) => o.status !== "Delivered").length} live in kitchen`,
      icon: ShoppingBag,
    },
    {
      label: "Registered Guests",
      value: String(users.length + 1420),
      delta: "+42 this week",
      icon: Users,
    },
    {
      label: "Active Menu Plates",
      value: String(foods.length),
      delta: "Across 9 kitchens",
      icon: UtensilsCrossed,
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-extrabold text-[#F7F3EC]">
          Executive Overview
        </h1>
        <p className="mt-1 text-xs text-[#A6A198]">
          Live storefront telemetry, kitchen volume, and revenue velocity.
        </p>
      </div>

      {/* KPI Grid */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.06 }}
              className="rounded-3xl border border-[#F7F3EC]/10 bg-[#151513] p-5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-wider text-[#A6A198] uppercase">
                  {kpi.label}
                </span>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FF6633]/15 text-[#FF6633]">
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <p className="mt-3 font-mono text-2xl font-bold text-[#F7F3EC]">
                {kpi.value}
              </p>
              <p className="mt-1 text-xs text-[#E9A23B]">{kpi.delta}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-3xl border border-[#F7F3EC]/10 bg-[#151513] p-6 lg:col-span-7">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="font-display text-lg font-bold text-[#F7F3EC]">
                7-Day Revenue Trend
              </h2>
              <p className="text-xs text-[#A6A198]">INR gross sales per day</p>
            </div>
            <Link
              href="/admin/analytics"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#FF6633] hover:underline"
            >
              Deep Analytics <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={REVENUE_SERIES}>
                <defs>
                  <linearGradient id="noirRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF6633" stopOpacity={0.45} />
                    <stop offset="95%" stopColor="#FF6633" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(247,243,236,0.06)" />
                <XAxis dataKey="day" stroke="#A6A198" fontSize={11} />
                <YAxis stroke="#A6A198" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1C1B18",
                    borderColor: "rgba(247,243,236,0.15)",
                    borderRadius: "12px",
                    color: "#F7F3EC",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#FF6633"
                  strokeWidth={2.5}
                  fill="url(#noirRevenue)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-3xl border border-[#F7F3EC]/10 bg-[#151513] p-6 lg:col-span-5">
          <h2 className="font-display text-lg font-bold text-[#F7F3EC]">
            Kitchen Category Volume
          </h2>
          <p className="mb-5 text-xs text-[#A6A198]">Revenue share by kitchen</p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={CATEGORY_SALES}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(247,243,236,0.06)" />
                <XAxis dataKey="name" stroke="#A6A198" fontSize={11} />
                <YAxis stroke="#A6A198" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1C1B18",
                    borderColor: "rgba(247,243,236,0.15)",
                    borderRadius: "12px",
                    color: "#F7F3EC",
                  }}
                />
                <Bar dataKey="sales" fill="#E9A23B" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="rounded-3xl border border-[#F7F3EC]/10 bg-[#151513] p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-[#F7F3EC]">
            Recent Kitchen Tickets
          </h2>
          <Link
            href="/admin/orders"
            className="text-xs font-semibold text-[#FF6633] hover:underline"
          >
            Manage All Orders →
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#F7F3EC]/10 font-mono text-[10px] tracking-wider text-[#A6A198] uppercase">
                <th className="pb-3 pr-4">Order</th>
                <th className="pb-3 pr-4">Customer</th>
                <th className="pb-3 pr-4">Items</th>
                <th className="pb-3 pr-4">Status</th>
                <th className="pb-3 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F7F3EC]/8">
              {orders.slice(0, 5).map((ord) => (
                <tr key={ord.id} className="hover:bg-white/[0.02]">
                  <td className="py-3.5 pr-4 font-mono font-bold text-[#F7F3EC]">
                    <Link
                      href={`/admin/orders/${ord.id}`}
                      className="hover:text-[#FF6633]"
                    >
                      {ord.orderNumber}
                    </Link>
                  </td>
                  <td className="py-3.5 pr-4 text-[#F7F3EC]">{ord.customerName}</td>
                  <td className="py-3.5 pr-4 text-[#A6A198]">
                    {ord.items.map((i) => `${i.quantity}× ${i.name}`).join(", ")}
                  </td>
                  <td className="py-3.5 pr-4">
                    <span className="rounded-full bg-[#E9A23B]/15 px-2.5 py-1 font-mono text-[10px] text-[#E9A23B]">
                      {ord.status}
                    </span>
                  </td>
                  <td className="py-3.5 text-right font-mono font-semibold text-[#F7F3EC]">
                    {formatINR(ord.total)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
