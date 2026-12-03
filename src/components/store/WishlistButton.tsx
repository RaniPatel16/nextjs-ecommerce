"use client";

import { Heart } from "lucide-react";
import { useWishlistStore } from "@/lib/stores/wishlist.store";
import { useMounted } from "@/hooks/useMounted";

export function WishlistButton({ productId }: { productId: string }) {
  const mounted = useMounted();
  const productIds = useWishlistStore((s) => s.productIds);
  const toggle = useWishlistStore((s) => s.toggle);

  const saved = mounted && productIds.includes(productId);

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        toggle(productId);
      }}
      aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
      className="rounded-full border border-gray-200 bg-white/90 p-2 text-gray-600 hover:text-red-500 transition"
    >
      <Heart className={`h-4 w-4 ${saved ? "fill-red-500 text-red-500" : ""}`} />
    </button>
  );
}
