import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useToast } from "./useToast";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  description?: string;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  addItem: (item: Omit<CartItem, "quantity">) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (item) => {
        const { items } = get();
        const existingItem = items.find((i) => i.id === item.id);
        const { addToast } = useToast.getState();

        if (existingItem) {
          set({
            items: items.map((i) =>
              i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
            ),
          });
          addToast({
            type: "success",
            title: "Item quantity updated",
            message: `${item.name} quantity increased to ${existingItem.quantity + 1}`,
          });
        } else {
          set({ items: [...items, { ...item, quantity: 1 }] });
          addToast({
            type: "success",
            title: "Item added to cart",
            message: `${item.name} has been added to your cart`,
          });
        }
      },

      removeItem: (id) => {
        const { items } = get();
        const itemToRemove = items.find((i) => i.id === id);
        set({ items: get().items.filter((item) => item.id !== id) });
        const { addToast } = useToast.getState();
        addToast({
          type: "success",
          title: "Item removed from cart",
          message: `${itemToRemove?.name} has been removed from your cart`,
        });
      },

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }
        set({
          items: get().items.map((item) =>
            item.id === id ? { ...item, quantity } : item
          ),
        });
      },

      clearCart: () => {
        set({ items: [] });
      },

      toggleCart: () => {
        set({ isOpen: !get().isOpen });
      },

      getTotalPrice: () => {
        return get().items.reduce((total, item) => total + item.price * item.quantity, 0);
      },

      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },
    }),
    {
      name: "cart-storage",
    }
  )
);