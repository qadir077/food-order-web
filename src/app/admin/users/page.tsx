"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useCatalogStore } from "@/store/useCatalogStore";
import { useUIStore } from "@/store/useUIStore";
import { formatINR } from "@/lib/utils";
import { UserProfile } from "@/types";

export default function AdminUsersPage() {
  const users = useCatalogStore((s) => s.users);
  const updateUserStatus = useCatalogStore((s) => s.updateUserStatus);
  const addToast = useUIStore((s) => s.addToast);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;
    return users.filter(
      (u) =>
        u.fullName.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.phone.toLowerCase().includes(q)
    );
  }, [users, query]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-extrabold text-[#F7F3EC]">
          Guest Directory ({users.length})
        </h1>
        <p className="mt-1 text-xs text-[#A6A198]">
          Search guests, inspect lifetime spend, and manage VIP tiers.
        </p>
      </div>

      <div className="rounded-2xl border border-[#F7F3EC]/10 bg-[#151513] p-4">
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A6A198]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, email, or phone..."
            className="w-full rounded-xl border border-[#F7F3EC]/10 bg-[#0B0B0A] py-2.5 pl-9 pr-3 text-xs text-[#F7F3EC]"
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl border border-[#F7F3EC]/10 bg-[#151513]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#F7F3EC]/10 font-mono text-[10px] tracking-wider text-[#A6A198] uppercase">
                <th className="p-4">Guest</th>
                <th className="p-4">Phone</th>
                <th className="p-4">Orders</th>
                <th className="p-4">Lifetime Spend</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F7F3EC]/8">
              {filtered.map((user) => (
                <tr key={user.id} className="hover:bg-white/[0.02]">
                  <td className="p-4">
                    <p className="font-semibold text-[#F7F3EC]">{user.fullName}</p>
                    <p className="text-[11px] text-[#A6A198]">{user.email}</p>
                  </td>
                  <td className="p-4 font-mono text-[#A6A198]">{user.phone}</td>
                  <td className="p-4 font-mono text-[#F7F3EC]">{user.ordersCount}</td>
                  <td className="p-4 font-mono font-semibold text-[#E9A23B]">
                    {formatINR(user.totalSpent)}
                  </td>
                  <td className="p-4">
                    <select
                      value={user.status}
                      onChange={(e) => {
                        const status = e.target.value as UserProfile["status"];
                        updateUserStatus(user.id, status);
                        addToast({
                          title: "Guest Tier Updated",
                          description: `${user.fullName} set to ${status}`,
                          variant: "info",
                        });
                      }}
                      className="rounded-lg border border-[#F7F3EC]/15 bg-[#0B0B0A] px-2.5 py-1.5 font-mono text-[11px] text-[#F7F3EC]"
                    >
                      <option value="Active">Active</option>
                      <option value="VIP">VIP</option>
                      <option value="Suspended">Suspended</option>
                    </select>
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
