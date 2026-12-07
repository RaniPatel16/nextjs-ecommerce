"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Trash2 } from "lucide-react";
import { useCartStore } from "@/lib/stores/cart.store";
import { useMounted } from "@/hooks/useMounted";
import { pushCartToServerIfLoggedIn } from "@/components/cart/CartSyncManager";

export default function CartPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const mounted = useMounted();

  const items = useCartStore((s) => s.items);
  const hasHydrated = useCartStore((s) => s.hasHydrated);
  const increaseQuantity = useCartStore((s) => s.increaseQuantity);
  const decreaseQuantity = useCartStore((s) => s.decreaseQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const clearCart = useCartStore((s) => s.clearCart);

  const isLoggedIn = status === "authenticated";
  const role = session?.user?.role;
  const isStaff = role === "ADMIN" || role === "MANAGER";

  if (!mounted || !hasHydrated) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="h-48 animate-pulse rounded-xl bg-gray-100" />
      </div>
    );
  }

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingFee = subtotal === 0 || subtotal >= 50 ? 0 : 5;
  const total = subtotal + shippingFee;

  async function handleIncrease(productId: string, variant: string) {
    increaseQuantity(productId, variant);
    await pushCartToServerIfLoggedIn(isLoggedIn);
  }

  async function handleDecrease(productId: string, variant: string) {
    decreaseQuantity(productId, variant);
    await pushCartToServerIfLoggedIn(isLoggedIn);
  }

  async function handleRemove(productId: string, variant: string) {
    removeItem(productId, variant);
    await pushCartToServerIfLoggedIn(isLoggedIn);
  }

  async function handleClear() {
    clearCart();
    await pushCartToServerIfLoggedIn(isLoggedIn);
  }

  function handleCheckout() {
    if (isLoggedIn) {
      router.push("/checkout");
    } else {
      router.push("/login?callbackUrl=/checkout");
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between border-b border-gray-200 pb-4">
        <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
        {items.length > 0 && (
          <button
            type="button"
            onClick={handleClear}
            className="text-sm font-medium text-red-600 hover:underline"
          >
            Clear Cart
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="mt-8 rounded-xl border border-dashed border-gray-300 p-12 text-center">
          <p className="text-base text-gray-600">Your cart is currently empty.</p>
          <Link
            href="/products"
            className="mt-4 inline-block rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-800"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={`${item.productId}-${item.variant}`}
                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-gray-200 bg-white p-4"
              >
                <div className="flex items-center gap-4">
                  <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-lg bg-gray-50">
                    <Image
                      src={item.image || "/images/products/mobile.svg"}
                      alt={item.name}
                      fill
                      sizes="96px"
                      className="object-contain"
                    />
                  </div>
                  <div>
                    <Link
                      href={`/products/${item.productId}`}
                      className="font-semibold text-gray-900 hover:underline"
                    >
                      {item.name}
                    </Link>
                    <p className="text-xs text-gray-500">Variant: {item.variant}</p>
                    <p className="mt-1 text-sm font-medium text-gray-800">
                      ${item.price.toFixed(2)} each
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="inline-flex items-center rounded-lg border border-gray-300">
                    <button
                      type="button"
                      disabled={item.quantity <= 1}
                      onClick={() => handleDecrease(item.productId, item.variant)}
                      className="px-2.5 py-1 text-sm font-semibold disabled:opacity-40"
                    >
                      -
                    </button>
                    <span className="px-3 text-sm font-medium">{item.quantity}</span>
                    <button
                      type="button"
                      disabled={item.quantity >= item.stock}
                      onClick={() => handleIncrease(item.productId, item.variant)}
                      className="px-2.5 py-1 text-sm font-semibold disabled:opacity-40"
                    >
                      +
                    </button>
                  </div>

                  <span className="w-20 text-right text-sm font-bold text-gray-900">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleRemove(item.productId, item.variant)}
                    aria-label={`Remove ${item.name}`}
                    className="rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 h-fit space-y-4">
            <h2 className="text-lg font-bold text-gray-900">Order Summary</h2>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-medium text-gray-900">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Shipping Fee</span>
                <span className="font-medium text-gray-900">
                  {shippingFee === 0 ? "Free" : `$${shippingFee.toFixed(2)}`}
                </span>
              </div>
              <div className="border-t border-gray-200 pt-2 flex justify-between text-base font-bold text-gray-900">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="button"
              disabled={isStaff}
              onClick={handleCheckout}
              className="w-full rounded-full bg-teal-700 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800 disabled:bg-stone-300 disabled:text-stone-600 transition"
            >
              {isStaff
                ? `Staff (${role}) Cannot Place Orders`
                : "Proceed to Checkout"}
            </button>
            {isStaff && (
              <p className="text-center text-xs font-medium text-indigo-700">
                Log in with a Customer (USER) account to place orders.
              </p>
            )}
            <p className="text-center text-xs text-gray-500">
              Free shipping on orders $50 and above. Cash on Delivery only.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
