"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItemDTO } from "@/types";

interface CartState {
  items: CartItemDTO[];
  hasHydrated: boolean;
  setHasHydrated: (hydrated: boolean) => void;
  addItem: (item: CartItemDTO) => void;
  removeItem: (productId: string, variant: string) => void;
  increaseQuantity: (productId: string, variant: string) => void;
  decreaseQuantity: (productId: string, variant: string) => void;
  clearCart: () => void;
  setItems: (items: CartItemDTO[]) => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      hasHydrated: false,
      setHasHydrated: (hydrated) => set({ hasHydrated: hydrated }),

      addItem: (newItem) =>
        set((state) => {
          const maxStock = Math.max(1, newItem.stock);
          const idx = state.items.findIndex(
            (i) => i.productId === newItem.productId && i.variant === newItem.variant
          );

          if (idx > -1) {
            const updated = [...state.items];
            const combinedQty = Math.min(
              maxStock,
              Math.max(1, updated[idx].quantity + newItem.quantity)
            );
            updated[idx] = { ...updated[idx], quantity: combinedQty, stock: newItem.stock };
            return { items: updated };
          }

          return {
            items: [
              ...state.items,
              {
                ...newItem,
                quantity: Math.min(maxStock, Math.max(1, newItem.quantity)),
              },
            ],
          };
        }),

      removeItem: (productId, variant) =>
        set((state) => ({
          items: state.items.filter(
            (i) => !(i.productId === productId && i.variant === variant)
          ),
        })),

      increaseQuantity: (productId, variant) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.productId === productId && i.variant === variant
              ? { ...i, quantity: Math.min(Math.max(1, i.stock), i.quantity + 1) }
              : i
          ),
        })),

      decreaseQuantity: (productId, variant) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.productId === productId && i.variant === variant
              ? { ...i, quantity: Math.max(1, i.quantity - 1) }
              : i
          ),
        })),

      clearCart: () => set({ items: [] }),

      setItems: (items) => set({ items }),
    }),
    {
      name: "novamart-cart",
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
