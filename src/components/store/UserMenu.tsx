"use client";

import { useState } from "react";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import { ChevronDown, LogOut, Package, Heart, Shield, User } from "lucide-react";
import { useCartStore } from "@/lib/stores/cart.store";

export function UserMenu() {
  const { data: session, status } = useSession();
  const [open, setOpen] = useState(false);
  const clearCart = useCartStore((s) => s.clearCart);

  if (status === "loading") {
    return <div className="hidden sm:block h-8 w-24 animate-pulse rounded-lg bg-gray-100" />;
  }

  const user = session?.user;

  if (!user) {
    return (
      <div className="hidden sm:flex items-center gap-2">
        <Link
          href="/login"
          className="rounded-lg px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-100"
        >
          Login
        </Link>
        <Link
          href="/register"
          className="rounded-lg bg-gray-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-gray-800"
        >
          Register
        </Link>
      </div>
    );
  }

  function handleLogout() {
    setOpen(false);
    clearCart();
    if (typeof window !== "undefined") {
      sessionStorage.removeItem("novamart-cart-synced");
    }
    signOut({ callbackUrl: "/" });
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-sm font-medium text-gray-800 hover:bg-gray-50"
      >
        <User className="h-4 w-4 text-gray-500" />
        <span className="max-w-28 truncate">{user.name || "Account"}</span>
        <ChevronDown className="h-3.5 w-3.5 text-gray-500" />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-52 rounded-xl border border-gray-200 bg-white py-1.5 shadow-lg z-50">
          <div className="border-b border-gray-100 px-3 py-2">
            <p className="text-xs font-semibold text-gray-900 truncate">
              {user.name}
            </p>
            <p className="text-xs text-gray-500 truncate">{user.email}</p>
          </div>

          <Link
            href="/orders"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
          >
            <Package className="h-4 w-4" /> My Orders
          </Link>
          <Link
            href="/wishlist"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
          >
            <Heart className="h-4 w-4" /> Wishlist
          </Link>
          <Link
            href="/account"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
          >
            <User className="h-4 w-4" /> Profile
          </Link>

          {user.role === "ADMIN" && (
            <Link
              href="/admin"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 px-3 py-2 text-sm font-semibold text-amber-700 hover:bg-amber-50"
            >
              <Shield className="h-4 w-4" /> Admin Panel
            </Link>
          )}

          <button
            type="button"
            onClick={handleLogout}
            className="mt-1 flex w-full items-center gap-2 border-t border-gray-100 px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50"
          >
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </div>
      )}
    </div>
  );
}
