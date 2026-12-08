"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import type { ProductDTO } from "@/types";
import { useCartStore } from "@/lib/stores/cart.store";
import { pushCartToServerIfLoggedIn } from "@/components/cart/CartSyncManager";
import { WishlistButton } from "./WishlistButton";

export function ProductDetailActions({ product }: { product: ProductDTO }) {
  const router = useRouter();
  const { status } = useSession();
  const addItem = useCartStore((s) => s.addItem);

  const variants = product.variants.length > 0 ? product.variants : ["Standard"];
  const [selectedVariant, setSelectedVariant] = useState(variants[0]);
  const [quantity, setQuantity] = useState(1);
  const [feedback, setFeedback] = useState("");

  const outOfStock = product.stock <= 0;

  async function handleAddToCart() {
    if (outOfStock) return;

    addItem({
      productId: product._id,
      name: product.name,
      price: product.price,
      image: product.images[0] || "/images/products/apex-phone-15-pro.jpg",
      variant: selectedVariant,
      quantity,
      stock: product.stock,
    });

    setFeedback(`Added ${quantity} × ${product.name} (${selectedVariant}) to your bag.`);
    await pushCartToServerIfLoggedIn(status === "authenticated");
  }

  return (
    <div className="space-y-5">
      <button
        type="button"
        onClick={() => router.back()}
        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#696B79] hover:text-[#282C3F]"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back
      </button>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-[#282C3F]">
          Select Option
        </label>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {variants.map((variant) => (
            <button
              key={variant}
              type="button"
              onClick={() => setSelectedVariant(variant)}
              className={`rounded-sm border px-4 py-2 text-xs font-bold transition ${
                selectedVariant === variant
                  ? "border-[#FF3F6C] bg-[#FF3F6C]/5 text-[#FF3F6C]"
                  : "border-[#EAEAEC] bg-white text-[#282C3F] hover:border-[#282C3F]"
              }`}
            >
              {variant}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="detail-qty" className="block text-xs font-bold uppercase tracking-wider text-[#282C3F]">
          Quantity
        </label>
        <div className="mt-2 inline-flex items-center rounded-sm border border-[#EAEAEC] bg-[#F5F5F6]">
          <button
            type="button"
            disabled={outOfStock || quantity <= 1}
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="px-3.5 py-1.5 text-sm font-bold text-[#282C3F] disabled:opacity-40"
          >
            -
          </button>
          <span id="detail-qty" className="px-4 py-1.5 text-xs font-bold text-[#282C3F]">
            {quantity}
          </span>
          <button
            type="button"
            disabled={outOfStock || quantity >= product.stock}
            onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
            className="px-3.5 py-1.5 text-sm font-bold text-[#282C3F] disabled:opacity-40"
          >
            +
          </button>
        </div>
      </div>

      <div className="flex items-center gap-3 pt-1">
        <button
          type="button"
          disabled={outOfStock}
          onClick={handleAddToCart}
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-sm bg-[#FF3F6C] px-6 py-3.5 text-xs font-extrabold uppercase tracking-widest text-white hover:bg-[#e6335e] disabled:bg-[#EAEAEC] disabled:text-[#696B79] transition"
        >
          <ShoppingBag className="h-4 w-4" />
          {outOfStock ? "Out of Stock" : "ADD TO BAG"}
        </button>

        <WishlistButton productId={product._id} />
      </div>

      {feedback && (
        <p role="status" className="text-xs font-semibold text-[#282C3F]">
          {feedback}
        </p>
      )}
    </div>
  );
}
