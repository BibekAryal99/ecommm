import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Order, OrderItem } from "@/types/order";

interface User {
  id: string;
  unsafeMetadata?: any;
  update: (data: { unsafeMetadata: any }) => Promise<any>;
}

interface OrderState {
  orders: Order[];
  createOrder: (orderData: Omit<Order, 'id' | 'userId' | 'createdAt' | 'updatedAt'>, user: User) => Promise<Order>;
  updateOrderStatus: (orderId: string, status: Order['status'], user: User) => Promise<void>;
  getUserOrders: (user: User) => Order[];
  getOrderById: (orderId: string) => Order | undefined;
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set, get) => ({
      orders: [],

      createOrder: async (orderData, user) => {
        if (!user?.id) {
          throw new Error("User not authenticated");
        }

        const newOrder: Order = {
          ...orderData,
          id: `order_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          userId: user.id,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        // Store in Clerk metadata
        try {
          const currentOrders = get().orders;
          const updatedOrders = [...currentOrders, newOrder];
          
          set({ orders: updatedOrders });

          // Also save to Clerk user metadata for persistence across devices
          await user.update({
            unsafeMetadata: {
              ...user.unsafeMetadata,
              orders: updatedOrders
            }
          });

          return newOrder;
        } catch (error) {
          console.error("Failed to save order to Clerk:", error);
          throw error;
        }
      },

      updateOrderStatus: async (orderId, status, user) => {
        const { orders } = get();
        const orderIndex = orders.findIndex(order => order.id === orderId);
        
        if (orderIndex === -1) {
          throw new Error("Order not found");
        }

        const updatedOrders = [...orders];
        updatedOrders[orderIndex] = {
          ...updatedOrders[orderIndex],
          status,
          updatedAt: new Date().toISOString(),
        };

        set({ orders: updatedOrders });

        // Update Clerk metadata
        if (user) {
          try {
            await user.update({
              unsafeMetadata: {
                ...user.unsafeMetadata,
                orders: updatedOrders
              }
            });
          } catch (error) {
            console.error("Failed to update order in Clerk:", error);
          }
        }
      },

      getUserOrders: (user) => {
        const { orders } = get();
        
        if (!user?.id) return [];
        
        return orders.filter(order => order.userId === user.id);
      },

      getOrderById: (orderId) => {
        const { orders } = get();
        return orders.find(order => order.id === orderId);
      },
    }),
    {
      name: "order-storage",
    }
  )
);
