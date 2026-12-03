"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface WishlistState {
  productIds: string[];
  add: (productId: string) => void;
  remove: (productId: string) => void;
  toggle: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      productIds: [],

      add: (productId) =>
        set((state) =>
          state.productIds.includes(productId)
            ? state
            : { productIds: [...state.productIds, productId] }
        ),

      remove: (productId) =>
        set((state) => ({
          productIds: state.productIds.filter((id) => id !== productId),
        })),

      toggle: (productId) => {
        const exists = get().productIds.includes(productId);
        if (exists) {
          get().remove(productId);
        } else {
          get().add(productId);
        }
      },

      isWishlisted: (productId) => get().productIds.includes(productId),
    }),
    {
      name: "novamart-wishlist",
    }
  )
);
