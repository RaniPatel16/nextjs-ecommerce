"use client";

import { Heart } from "lucide-react";
import { useState } from "react";

export function WishlistButton({ productId }: { productId: string }) {
  const [saved, setSaved] = useState(false);

  return (
    <button
      type="button"
      data-product-id={productId}
      onClick={(e) => {
        e.preventDefault();
        setSaved((prev) => !prev);
      }}
      aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
      className="rounded-full border border-gray-200 bg-white/90 p-2 text-gray-600 hover:text-red-500 transition"
    >
      <Heart className={`h-4 w-4 ${saved ? "fill-red-500 text-red-500" : ""}`} />
    </button>
  );
}
