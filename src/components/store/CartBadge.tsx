"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCartStore } from "@/lib/stores/cart.store";
import { useMounted } from "@/hooks/useMounted";

export function CartBadge() {
  const mounted = useMounted();
  const hasHydrated = useCartStore((s) => s.hasHydrated);
  const items = useCartStore((s) => s.items);

  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Link
      href="/cart"
      aria-label="Shopping Cart"
      className="relative inline-flex items-center gap-2 rounded-full border border-stone-200 bg-stone-50 px-3.5 py-1.5 text-sm font-medium text-stone-800 hover:border-teal-600 hover:bg-teal-50/50 transition"
    >
      <ShoppingBag className="h-4 w-4 text-teal-700" />
      <span className="hidden sm:inline">Bag</span>
      {mounted && hasHydrated && count > 0 && (
        <span className="inline-flex items-center justify-center rounded-full bg-orange-600 px-1.5 py-0.5 text-xs font-bold text-white min-w-5">
          {count}
        </span>
      )}
    </Link>
  );
}
