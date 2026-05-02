import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useToast } from "./useToast";

export interface WishlistItem {
  id: string;
  name: string;
  price: number;
  image: string;
  description?: string;
  category?: string;
  addedAt: string;
}

interface WishlistState {
  items: WishlistItem[];
  addItem: (item: Omit<WishlistItem, "addedAt">) => void;
  removeItem: (id: string) => void;
  toggleItem: (item: Omit<WishlistItem, "addedAt">) => void;
  clearWishlist: () => void;
  isInWishlist: (id: string) => boolean;
  getItemCount: () => number;
}

export const useWishlist = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (item) => {
        const { items } = get();
        const existingItem = items.find((i) => i.id === item.id);
        const { addToast } = useToast.getState();

        if (existingItem) {
          addToast({
            type: "info",
            title: "Already in wishlist",
            message: `${item.name} is already in your wishlist`,
          });
          return;
        }

        const newItem = { ...item, addedAt: new Date().toISOString() };
        set({ items: [...items, newItem] });
        
        addToast({
          type: "success",
          title: "Added to wishlist",
          message: `${item.name} has been added to your wishlist`,
        });
      },

      removeItem: (id) => {
        const { items } = get();
        const itemToRemove = items.find((i) => i.id === id);
        set({ items: items.filter((item) => item.id !== id) });
        
        const { addToast } = useToast.getState();
        addToast({
          type: "success",
          title: "Removed from wishlist",
          message: `${itemToRemove?.name} has been removed from your wishlist`,
        });
      },

      toggleItem: (item) => {
        const { isInWishlist, addItem, removeItem } = get();
        
        if (isInWishlist(item.id)) {
          removeItem(item.id);
        } else {
          addItem(item);
        }
      },

      clearWishlist: () => {
        set({ items: [] });
        const { addToast } = useToast.getState();
        addToast({
          type: "info",
          title: "Wishlist cleared",
          message: "All items have been removed from your wishlist",
        });
      },

      isInWishlist: (id) => {
        const { items } = get();
        return items.some((item) => item.id === id);
      },

      getItemCount: () => {
        const { items } = get();
        return items.length;
      },
    }),
    {
      name: "wishlist-storage",
    }
  )
);
