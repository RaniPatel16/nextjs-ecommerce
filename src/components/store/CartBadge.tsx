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
      aria-label="Shopping Bag"
      className="relative flex flex-col items-center gap-0.5 text-[#282C3F] hover:text-[#FF3F6C] transition"
    >
      <div className="relative">
        <ShoppingBag className="h-4 w-4" />
        {mounted && hasHydrated && count > 0 && (
          <span className="absolute -right-2.5 -top-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#FF3F6C] px-1 text-[10px] font-bold text-white">
            {count}
          </span>
        )}
      </div>
      <span className="hidden sm:inline text-[10px] font-bold uppercase tracking-wide">
        Bag
      </span>
    </Link>
  );
}
