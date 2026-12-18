"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Address, Order, OrderItem, OrderStatus } from "@/types";
import { INITIAL_ORDERS, ORDER_STATUS_SEQUENCE } from "@/data/orders";

interface CreateOrderInput {
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  items: OrderItem[];
  subtotal: number;
  deliveryCharge: number;
  tax: number;
  discount: number;
  couponCode?: string;
  total: number;
  paymentMethod: Order["paymentMethod"];
  address: Address;
  deliveryInstructions?: string;
}

interface OrderState {
  orders: Order[];
  createOrder: (input: CreateOrderInput) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  advanceOrderStatus: (orderId: string) => OrderStatus | null;
  getOrderById: (idOrNumber: string) => Order | undefined;
}

const STATUS_NOTES: Record<OrderStatus, string> = {
  "Order Placed": "Order received by NOIR Concierge Kitchen.",
  Confirmed: "Head Chef accepted your ticket and assigned prep station.",
  Preparing: "Dish is currently being seared and plated fresh.",
  "Ready for Pickup": "Quality-checked, sealed in thermal noir packaging.",
  "Out for Delivery": "NOIR White-Glove Courier is en route to your door.",
  Delivered: "Delivered with care. Enjoy your NOIR experience.",
};

function buildTimeline(targetStatus: OrderStatus, baseDate = new Date()) {
  const targetIdx = ORDER_STATUS_SEQUENCE.indexOf(targetStatus);
  return ORDER_STATUS_SEQUENCE.map((status, idx) => ({
    status,
    timestamp:
      idx <= targetIdx
        ? new Date(baseDate.getTime() + idx * 6 * 60000).toLocaleTimeString(
            "en-IN",
            { hour: "2-digit", minute: "2-digit" }
          )
        : "Pending",
    note: STATUS_NOTES[status],
    completed: idx <= targetIdx,
  }));
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set, get) => ({
      orders: INITIAL_ORDERS,

      createOrder: (input) => {
        const now = new Date();
        const orderNumber = `NOIR-${Math.floor(8500 + Math.random() * 1499)}`;
        const newOrder: Order = {
          id: `ord-${Date.now()}`,
          orderNumber,
          customerId: input.customerId,
          customerName: input.customerName,
          customerEmail: input.customerEmail,
          customerPhone: input.customerPhone,
          items: input.items,
          subtotal: input.subtotal,
          deliveryCharge: input.deliveryCharge,
          tax: input.tax,
          discount: input.discount,
          couponCode: input.couponCode,
          total: input.total,
          paymentMethod: input.paymentMethod,
          paymentStatus: input.paymentMethod === "COD" ? "Pending" : "Paid",
          status: "Confirmed",
          address: input.address,
          deliveryInstructions: input.deliveryInstructions,
          estimatedDelivery: "28–35 mins",
          createdAt: now.toISOString(),
          timeline: buildTimeline("Confirmed", now),
        };
        set((state) => ({ orders: [newOrder, ...state.orders] }));
        return newOrder;
      },

      updateOrderStatus: (orderId, status) =>
        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === orderId || order.orderNumber === orderId
              ? {
                  ...order,
                  status,
                  paymentStatus:
                    status === "Delivered" ? "Paid" : order.paymentStatus,
                  timeline: buildTimeline(status, new Date(order.createdAt)),
                }
              : order
          ),
        })),

      advanceOrderStatus: (orderId) => {
        const order = get().orders.find(
          (o) => o.id === orderId || o.orderNumber === orderId
        );
        if (!order) return null;
        const idx = ORDER_STATUS_SEQUENCE.indexOf(order.status);
        if (idx === -1 || idx >= ORDER_STATUS_SEQUENCE.length - 1) return null;
        const nextStatus = ORDER_STATUS_SEQUENCE[idx + 1];
        get().updateOrderStatus(order.id, nextStatus);
        return nextStatus;
      },

      getOrderById: (idOrNumber) =>
        get().orders.find(
          (o) => o.id === idOrNumber || o.orderNumber === idOrNumber
        ),
    }),
    {
      name: "noir-orders-storage",
    }
  )
);
