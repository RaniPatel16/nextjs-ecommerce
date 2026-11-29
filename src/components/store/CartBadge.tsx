"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useMounted } from "@/hooks/useMounted";

export function CartBadge() {
  const mounted = useMounted();
  const count = 0; // Connected to Zustand store in Milestone 6

  return (
    <Link
      href="/cart"
      aria-label="Shopping Cart"
      className="relative inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition"
    >
      <ShoppingCart className="h-4 w-4" />
      <span className="hidden sm:inline">Cart</span>
      {mounted && count > 0 && (
        <span className="inline-flex items-center justify-center rounded-full bg-amber-500 px-1.5 py-0.5 text-xs font-bold text-white min-w-5">
          {count}
        </span>
      )}
    </Link>
  );
}
