"use client";

import { useEffect } from "react";
import { useSession } from "next-auth/react";
import { useCartStore } from "@/lib/stores/cart.store";

const SYNC_KEY = "novamart-cart-synced";

export async function pushCartToServerIfLoggedIn(isLoggedIn: boolean) {
  if (!isLoggedIn) return;
  const items = useCartStore.getState().items;
  try {
    const res = await fetch("/api/cart", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mode: "replace",
        items: items.map((i) => ({
          productId: i.productId,
          variant: i.variant,
          quantity: i.quantity,
        })),
      }),
    });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.items)) {
        useCartStore.getState().setItems(data.items);
      }
    }
  } catch {
    // Keep local cache if transient network issue occurs
  }
}

export function CartSyncManager() {
  const { data: session, status } = useSession();
  const hasHydrated = useCartStore((s) => s.hasHydrated);
  const setItems = useCartStore((s) => s.setItems);

  useEffect(() => {
    if (
      status !== "authenticated" ||
      !session?.user?.id ||
      session.user.role !== "USER" ||
      !hasHydrated
    ) {
      return;
    }

    const alreadySyncedUser = sessionStorage.getItem(SYNC_KEY);
    if (alreadySyncedUser === session.user.id) return;

    let cancelled = false;
    async function syncOnLogin() {
      const localItems = useCartStore.getState().items;
      try {
        const res = await fetch("/api/cart", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mode: "merge",
            items: localItems.map((i) => ({
              productId: i.productId,
              variant: i.variant,
              quantity: i.quantity,
            })),
          }),
        });
        if (!res.ok || cancelled) return;
        const data = await res.json();
        if (!cancelled && Array.isArray(data.items)) {
          setItems(data.items);
          sessionStorage.setItem(SYNC_KEY, session!.user.id);
        }
      } catch {
        // Ignore transient failure; will retry on next render
      }
    }

    syncOnLogin();
    return () => {
      cancelled = true;
    };
  }, [status, session, hasHydrated, setItems]);

  return null;
}
