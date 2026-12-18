"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";

const HOURLY_ORDERS = [
  { hour: "12 PM", orders: 22 },
  { hour: "2 PM", orders: 34 },
  { hour: "5 PM", orders: 19 },
  { hour: "8 PM", orders: 76 },
  { hour: "10 PM", orders: 94 },
  { hour: "12 AM", orders: 62 },
];

const PAYMENT_SPLIT = [
  { name: "UPI", value: 58 },
  { name: "Card", value: 26 },
  { name: "COD", value: 11 },
  { name: "NetBanking", value: 5 },
];

const TOP_DISHES = [
  { dish: "Truffle Burger", units: 342 },
  { dish: "Lava Cake", units: 318 },
  { dish: "Korean Chicken", units: 286 },
  { dish: "Margherita", units: 254 },
  { dish: "Kuro Ramen", units: 198 },
];

const PIE_COLORS = ["#FF6633", "#E9A23B", "#F7F3EC", "#A6A198"];

export default function AdminAnalyticsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-extrabold text-[#F7F3EC]">
          Culinary Analytics
        </h1>
        <p className="mt-1 text-xs text-[#A6A198]">
          Peak craving windows, payment mix, and dish velocity.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-3xl border border-[#F7F3EC]/10 bg-[#151513] p-6 lg:col-span-7">
          <h2 className="mb-4 font-display text-lg font-bold text-[#F7F3EC]">
            Hourly Order Velocity
          </h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={HOURLY_ORDERS}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(247,243,236,0.06)" />
                <XAxis dataKey="hour" stroke="#A6A198" fontSize={11} />
                <YAxis stroke="#A6A198" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1C1B18",
                    borderColor: "rgba(247,243,236,0.15)",
                    borderRadius: "12px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="orders"
                  stroke="#FF6633"
                  strokeWidth={3}
                  dot={{ fill: "#E9A23B", r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-3xl border border-[#F7F3EC]/10 bg-[#151513] p-6 lg:col-span-5">
          <h2 className="mb-4 font-display text-lg font-bold text-[#F7F3EC]">
            Payment Channel Share (%)
          </h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={PAYMENT_SPLIT}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={58}
                  outerRadius={92}
                  paddingAngle={4}
                >
                  {PAYMENT_SPLIT.map((_, idx) => (
                    <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1C1B18",
                    borderColor: "rgba(247,243,236,0.15)",
                    borderRadius: "12px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-3xl border border-[#F7F3EC]/10 bg-[#151513] p-6 lg:col-span-12">
          <h2 className="mb-4 font-display text-lg font-bold text-[#F7F3EC]">
            Top Performing Plates (Units Sold)
          </h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={TOP_DISHES} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(247,243,236,0.06)" />
                <XAxis type="number" stroke="#A6A198" fontSize={11} />
                <YAxis
                  type="category"
                  dataKey="dish"
                  stroke="#F7F3EC"
                  fontSize={11}
                  width={120}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1C1B18",
                    borderColor: "rgba(247,243,236,0.15)",
                    borderRadius: "12px",
                  }}
                />
                <Bar dataKey="units" fill="#FF6633" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
