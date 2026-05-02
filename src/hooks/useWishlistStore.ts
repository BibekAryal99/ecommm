import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useToast } from "./useToast";

export interface WishlistItem {
  id: string;
  name: string;
  price: number;
  image: string;
  description?: string;
}

interface WishlistState {
  items: WishlistItem[];
  addToWishlist: (item: WishlistItem) => void;
  removeFromWishlist: (id: string) => void;
  isInWishlist: (id: string) => boolean;
  clearWishlist: () => void;
  getWishlistCount: () => number;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],

      addToWishlist: (item) => {
        const { items } = get();
        const existingItem = items.find((i) => i.id === item.id);
        const { addToast } = useToast.getState();

        if (existingItem) {
          addToast({
            type: "info",
            title: "Already in wishlist",
            message: `${item.name} is already in your wishlist`,
          });
        } else {
          set({ items: [...items, item] });
          addToast({
            type: "success",
            title: "Added to wishlist",
            message: `${item.name} has been added to your wishlist`,
          });
        }
      },

      removeFromWishlist: (id) => {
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

      isInWishlist: (id) => {
        const { items } = get();
        return items.some((item) => item.id === id);
      },

      clearWishlist: () => {
        set({ items: [] });
      },

      getWishlistCount: () => {
        return get().items.length;
      },
    }),
    {
      name: "wishlist-storage",
    }
  )
);
