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
        <div className="h-48 animate-pulse rounded-2xl bg-stone-100" />
      </div>
    );
  }

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingFee = subtotal === 0 || subtotal >= 50 ? 0 : 5;
  const total = subtotal + shippingFee;
  const freeShippingProgress = Math.min(100, Math.round((subtotal / 50) * 100));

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
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      {/* 3-Step Checkout Progress Bar */}
      <div className="grid grid-cols-3 gap-2 rounded-2xl border border-stone-200 bg-white p-3 text-center text-xs font-semibold">
        <div className="rounded-xl bg-teal-700 py-2 text-white">
          1. Shopping Bag
        </div>
        <div className="rounded-xl bg-stone-100 py-2 text-stone-500">
          2. Delivery &amp; COD
        </div>
        <div className="rounded-xl bg-stone-100 py-2 text-stone-500">
          3. Order Confirmed
        </div>
      </div>

      <div className="flex items-center justify-between border-b border-stone-200 pb-4">
        <h1 className="text-3xl font-bold text-stone-900">Your Shopping Bag</h1>
        {items.length > 0 && (
          <button
            type="button"
            onClick={handleClear}
            className="text-sm font-medium text-rose-600 hover:underline"
          >
            Clear Bag
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center">
          <p className="text-base text-stone-600">Your shopping bag is empty.</p>
          <Link
            href="/products"
            className="mt-4 inline-block rounded-full bg-teal-700 px-6 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-3">
            {items.map((item) => (
              <div
                key={`${item.productId}-${item.variant}`}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-4"
              >
                <div className="flex items-center gap-4">
                  <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-[#f4f1ea] p-2">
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
                      className="font-bold text-stone-900 hover:text-teal-700"
                    >
                      {item.name}
                    </Link>
                    <p className="mt-0.5 inline-block rounded-md bg-stone-100 px-2 py-0.5 text-[11px] font-medium text-stone-600">
                      {item.variant}
                    </p>
                    <p className="mt-1 text-sm font-medium text-stone-700">
                      ${item.price.toFixed(2)} each
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="inline-flex items-center rounded-full border border-stone-300 bg-stone-50">
                    <button
                      type="button"
                      disabled={item.quantity <= 1}
                      onClick={() => handleDecrease(item.productId, item.variant)}
                      className="px-3 py-1 text-sm font-semibold disabled:opacity-40"
                    >
                      -
                    </button>
                    <span className="px-3 text-sm font-semibold">{item.quantity}</span>
                    <button
                      type="button"
                      disabled={item.quantity >= item.stock}
                      onClick={() => handleIncrease(item.productId, item.variant)}
                      className="px-3 py-1 text-sm font-semibold disabled:opacity-40"
                    >
                      +
                    </button>
                  </div>

                  <span className="w-20 text-right text-base font-bold text-stone-900">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleRemove(item.productId, item.variant)}
                    aria-label={`Remove ${item.name}`}
                    className="rounded-lg p-2 text-stone-400 hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Receipt-Style Summary Card */}
          <div className="lg:col-span-4 rounded-2xl border border-stone-200 bg-white p-6 h-fit space-y-4 shadow-sm">
            <h2 className="text-lg font-bold text-stone-900">Bag Receipt</h2>

            <div className="rounded-xl bg-[#faf8f5] p-3 space-y-1.5">
              <div className="flex justify-between text-xs font-medium text-stone-700">
                <span>
                  {subtotal >= 50
                    ? "Free COD shipping unlocked!"
                    : `Add $${(50 - subtotal).toFixed(2)} more for free shipping`}
                </span>
                <span>{freeShippingProgress}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-stone-200 overflow-hidden">
                <div
                  className="h-full rounded-full bg-teal-700 transition-all"
                  style={{ width: `${freeShippingProgress}%` }}
                />
              </div>
            </div>

            <div className="space-y-2 text-sm text-stone-600 border-t border-dashed border-stone-200 pt-3">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-stone-900">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>COD Shipping</span>
                <span className="font-semibold text-stone-900">
                  {shippingFee === 0 ? "Free" : `$${shippingFee.toFixed(2)}`}
                </span>
              </div>
              <div className="border-t border-dashed border-stone-200 pt-2.5 flex justify-between text-base font-bold text-stone-900">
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
          </div>
        </div>
      )}
    </div>
  );
}
