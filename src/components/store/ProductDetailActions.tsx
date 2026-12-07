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
  const { data: session, status } = useSession();
  const addItem = useCartStore((s) => s.addItem);

  const variants = product.variants.length > 0 ? product.variants : ["Standard"];
  const [selectedVariant, setSelectedVariant] = useState(variants[0]);
  const [quantity, setQuantity] = useState(1);
  const [feedback, setFeedback] = useState("");

  const role = session?.user?.role;
  const isStaff = role === "ADMIN" || role === "MANAGER";
  const outOfStock = product.stock <= 0;

  async function handleAddToCart() {
    if (outOfStock || isStaff) return;

    addItem({
      productId: product._id,
      name: product.name,
      price: product.price,
      image: product.images[0] || "/images/products/mobile.svg",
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
        className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-600 hover:text-stone-900"
      >
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      <div>
        <label className="block text-sm font-medium text-stone-700">
          Select Variant
        </label>
        <div className="mt-2 flex flex-wrap gap-2">
          {variants.map((variant) => (
            <button
              key={variant}
              type="button"
              onClick={() => setSelectedVariant(variant)}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
                selectedVariant === variant
                  ? "border-teal-700 bg-teal-700 text-white"
                  : "border-stone-300 bg-white text-stone-700 hover:bg-stone-50"
              }`}
            >
              {variant}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="detail-qty" className="block text-sm font-medium text-stone-700">
          Quantity
        </label>
        <div className="mt-2 inline-flex items-center rounded-full border border-stone-300 bg-white">
          <button
            type="button"
            disabled={outOfStock || quantity <= 1}
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="px-3.5 py-1.5 text-sm font-semibold disabled:opacity-40"
          >
            -
          </button>
          <span id="detail-qty" className="px-4 py-1.5 text-sm font-medium">
            {quantity}
          </span>
          <button
            type="button"
            disabled={outOfStock || quantity >= product.stock}
            onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
            className="px-3.5 py-1.5 text-sm font-semibold disabled:opacity-40"
          >
            +
          </button>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          disabled={outOfStock || isStaff}
          onClick={handleAddToCart}
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-teal-700 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-800 disabled:bg-stone-200 disabled:text-stone-500 transition"
        >
          <ShoppingBag className="h-4 w-4" />
          {isStaff
            ? `Staff Account (${role}) Cannot Order`
            : outOfStock
            ? "Out of Stock"
            : "Add to Bag"}
        </button>

        {!isStaff && <WishlistButton productId={product._id} />}
      </div>

      {isStaff && (
        <p className="text-xs font-medium text-indigo-700">
          Signed in as {role}. Sign in with a Customer (USER) account to add items and place orders.
        </p>
      )}

      {feedback && (
        <p role="status" className="text-sm font-medium text-teal-800">
          {feedback}
        </p>
      )}
    </div>
  );
}
