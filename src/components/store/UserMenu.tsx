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
    return (
      <div className="hidden sm:block h-8 w-24 animate-pulse rounded-full bg-stone-100" />
    );
  }

  const user = session?.user;

  if (!user) {
    return (
      <div className="hidden sm:flex items-center gap-2">
        <Link
          href="/login"
          className="rounded-full px-3.5 py-1.5 text-sm font-medium text-stone-700 hover:bg-stone-100"
        >
          Login
        </Link>
        <Link
          href="/register"
          className="rounded-full bg-teal-700 px-4 py-1.5 text-sm font-semibold text-white hover:bg-teal-800 transition"
        >
          Register
        </Link>
      </div>
    );
  }

  const isStaff = user.role === "ADMIN" || user.role === "MANAGER";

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
        className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-3 py-1.5 text-sm font-medium text-stone-800 hover:border-teal-600"
      >
        <User className="h-4 w-4 text-teal-700" />
        <span className="max-w-28 truncate">{user.name || "Account"}</span>
        <span className="rounded-full bg-teal-50 px-2 py-0.5 text-[10px] font-bold uppercase text-teal-800">
          {user.role}
        </span>
        <ChevronDown className="h-3.5 w-3.5 text-stone-500" />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-stone-200 bg-white py-2 shadow-xl z-50">
          <div className="border-b border-stone-100 px-4 py-2">
            <p className="text-xs font-semibold text-stone-900 truncate">
              {user.name}
            </p>
            <p className="text-xs text-stone-500 truncate">{user.email}</p>
          </div>

          {isStaff ? (
            <Link
              href="/admin"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-indigo-700 hover:bg-indigo-50"
            >
              <Shield className="h-4 w-4" />{" "}
              {user.role === "ADMIN" ? "Admin Panel" : "Manager Console"}
            </Link>
          ) : (
            <>
              <Link
                href="/orders"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 px-4 py-2 text-sm text-stone-700 hover:bg-stone-50"
              >
                <Package className="h-4 w-4 text-teal-700" /> My Orders
              </Link>
              <Link
                href="/wishlist"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 px-4 py-2 text-sm text-stone-700 hover:bg-stone-50"
              >
                <Heart className="h-4 w-4 text-orange-600" /> Wishlist
              </Link>
            </>
          )}
          <Link
            href="/account"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 px-4 py-2 text-sm text-stone-700 hover:bg-stone-50"
          >
            <User className="h-4 w-4 text-stone-500" /> Profile
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="mt-1 flex w-full items-center gap-2 border-t border-stone-100 px-4 py-2 text-left text-sm text-rose-600 hover:bg-rose-50"
          >
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </div>
      )}
    </div>
  );
}
