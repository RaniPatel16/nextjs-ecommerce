"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Trash2 } from "lucide-react";
import { useWishlistStore } from "@/lib/stores/wishlist.store";
import { useMounted } from "@/hooks/useMounted";
import { getWishlistProductsAction } from "@/actions/cart.actions";
import type { ProductDTO } from "@/types";

export default function WishlistPage() {
  const mounted = useMounted();
  const productIds = useWishlistStore((s) => s.productIds);
  const remove = useWishlistStore((s) => s.remove);
  const [products, setProducts] = useState<ProductDTO[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!mounted) return;
    if (productIds.length === 0) {
      setProducts([]);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    getWishlistProductsAction(productIds)
      .then((res) => {
        if (!cancelled) setProducts(res);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [mounted, productIds]);

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">My Wishlist</h1>

      {!mounted || loading ? (
        <div className="h-40 animate-pulse rounded-lg bg-gray-100" />
      ) : products.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 p-10 text-center">
          <p className="text-sm text-gray-600">No items saved in your wishlist yet.</p>
          <Link
            href="/products"
            className="mt-4 inline-block rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white"
          >
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {products.map((p) => (
            <div
              key={p._id}
              className="flex items-center justify-between gap-4 rounded-xl border border-gray-200 p-4"
            >
              <div className="flex items-center gap-3">
                <div className="relative h-16 w-16 shrink-0 rounded-lg bg-gray-50">
                  <Image
                    src={p.images[0] || "/images/products/mobile.svg"}
                    alt={p.name}
                    fill
                    sizes="64px"
                    className="object-contain"
                  />
                </div>
                <div>
                  <Link
                    href={`/products/${p._id}`}
                    className="font-semibold text-gray-900 hover:underline line-clamp-1"
                  >
                    {p.name}
                  </Link>
                  <p className="text-sm font-bold text-gray-800">
                    ${p.price.toFixed(2)}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => remove(p._id)}
                aria-label={`Remove ${p.name} from wishlist`}
                className="rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-600"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
