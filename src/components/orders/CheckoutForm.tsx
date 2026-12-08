"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  checkoutAddressSchema,
  type CheckoutAddressInput,
} from "@/lib/validations/order.schema";
import { placeOrderAction } from "@/actions/order.actions";
import { useCartStore } from "@/lib/stores/cart.store";
import type { CartItemDTO } from "@/types";

export function CheckoutForm({
  initialItems,
  defaultName,
}: {
  initialItems: CartItemDTO[];
  defaultName: string;
}) {
  const router = useRouter();
  const zustandItems = useCartStore((s) => s.items);
  const hasHydrated = useCartStore((s) => s.hasHydrated);
  const setItems = useCartStore((s) => s.setItems);

  const [syncDone, setSyncDone] = useState(false);
  const [serverError, setServerError] = useState("");

  const syncing =
    hasHydrated &&
    initialItems.length === 0 &&
    zustandItems.length > 0 &&
    !syncDone;

  // If user just logged in via checkout redirect, ensure local cart is synced to DB
  useEffect(() => {
    if (!syncing) {
      return;
    }

    let cancelled = false;
    fetch("/api/cart", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mode: "merge",
        items: zustandItems.map((i) => ({
          productId: i.productId,
          variant: i.variant,
          quantity: i.quantity,
        })),
      }),
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data?.items) {
          setItems(data.items);
          router.refresh();
        }
      })
      .finally(() => {
        if (!cancelled) setSyncDone(true);
      });

    return () => {
      cancelled = true;
    };
  }, [syncing, zustandItems, setItems, router]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutAddressInput>({
    resolver: zodResolver(checkoutAddressSchema),
    defaultValues: {
      fullName: defaultName,
      phone: "",
      addressLine: "",
      city: "",
      state: "",
      pincode: "",
    },
  });

  if (syncing) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-8 text-center text-sm text-gray-600">
        Syncing your cart for checkout...
      </div>
    );
  }

  if (initialItems.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
        <p className="text-base font-medium text-gray-700">
          Your cart is empty. Add items before checking out.
        </p>
        <Link
          href="/products"
          className="mt-4 inline-block rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  const subtotal = initialItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shippingFee = subtotal >= 50 ? 0 : 5;
  const total = subtotal + shippingFee;

  async function onSubmit(values: CheckoutAddressInput) {
    setServerError("");
    const result = await placeOrderAction(values);
    if (result && !result.success) {
      setServerError(result.message);
    }
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="lg:col-span-2 rounded-xl border border-gray-200 bg-white p-6 space-y-5"
      >
        <h1 className="text-2xl font-bold text-gray-900">Checkout</h1>

        {serverError && (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {serverError}
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">
              Full Name
            </label>
            <input
              id="fullName"
              {...register("fullName")}
              aria-describedby={errors.fullName ? "err-fullName" : undefined}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />
            {errors.fullName && (
              <p id="err-fullName" role="alert" className="mt-1 text-xs text-red-600">
                {errors.fullName.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
              Phone Number
            </label>
            <input
              id="phone"
              type="tel"
              {...register("phone")}
              aria-describedby={errors.phone ? "err-phone" : undefined}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />
            {errors.phone && (
              <p id="err-phone" role="alert" className="mt-1 text-xs text-red-600">
                {errors.phone.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="addressLine" className="block text-sm font-medium text-gray-700">
            Street Address
          </label>
          <input
            id="addressLine"
            {...register("addressLine")}
            aria-describedby={errors.addressLine ? "err-addressLine" : undefined}
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
          />
          {errors.addressLine && (
            <p id="err-addressLine" role="alert" className="mt-1 text-xs text-red-600">
              {errors.addressLine.message}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="city" className="block text-sm font-medium text-gray-700">
              City
            </label>
            <input
              id="city"
              {...register("city")}
              aria-describedby={errors.city ? "err-city" : undefined}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />
            {errors.city && (
              <p id="err-city" role="alert" className="mt-1 text-xs text-red-600">
                {errors.city.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="state" className="block text-sm font-medium text-gray-700">
              State
            </label>
            <input
              id="state"
              {...register("state")}
              aria-describedby={errors.state ? "err-state" : undefined}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />
            {errors.state && (
              <p id="err-state" role="alert" className="mt-1 text-xs text-red-600">
                {errors.state.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="pincode" className="block text-sm font-medium text-gray-700">
              Pincode / ZIP
            </label>
            <input
              id="pincode"
              {...register("pincode")}
              aria-describedby={errors.pincode ? "err-pincode" : undefined}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />
            {errors.pincode && (
              <p id="err-pincode" role="alert" className="mt-1 text-xs text-red-600">
                {errors.pincode.message}
              </p>
            )}
          </div>
        </div>

        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
          <p className="text-sm font-semibold text-amber-900">
            Payment Method: Cash on Delivery (COD)
          </p>
          <p className="mt-0.5 text-xs text-amber-800">
            Pay in cash when your order is delivered to your address.
          </p>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-sm bg-[#FF3F6C] px-5 py-3.5 text-xs font-extrabold uppercase tracking-widest text-white hover:bg-[#e6335e] disabled:opacity-60 transition"
        >
          {isSubmitting ? "Placing Order..." : `PLACE ORDER ($${total.toFixed(2)})`}
        </button>
      </form>

      <div className="rounded-xl border border-gray-200 bg-white p-6 h-fit space-y-4">
        <h2 className="text-lg font-bold text-gray-900">Order Summary</h2>
        <ul className="divide-y divide-gray-100 text-sm">
          {initialItems.map((item) => (
            <li
              key={`${item.productId}-${item.variant}`}
              className="py-2.5 flex justify-between gap-2"
            >
              <div>
                <p className="font-medium text-gray-900">{item.name}</p>
                <p className="text-xs text-gray-500">
                  {item.variant} &times; {item.quantity}
                </p>
              </div>
              <span className="font-semibold text-gray-900">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
            </li>
          ))}
        </ul>

        <div className="border-t border-gray-200 pt-3 space-y-1.5 text-sm">
          <div className="flex justify-between text-gray-600">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>Shipping</span>
            <span>{shippingFee === 0 ? "Free" : `$${shippingFee.toFixed(2)}`}</span>
          </div>
          <div className="flex justify-between text-base font-bold text-gray-900 pt-1">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
