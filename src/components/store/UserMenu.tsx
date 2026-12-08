"use client";

import { useState } from "react";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import { LogOut, Package, Heart, Shield, User } from "lucide-react";
import { useCartStore } from "@/lib/stores/cart.store";

export function UserMenu() {
  const { data: session, status } = useSession();
  const [open, setOpen] = useState(false);
  const clearCart = useCartStore((s) => s.clearCart);

  if (status === "loading") {
    return <div className="h-8 w-12 animate-pulse rounded-sm bg-[#F5F5F6]" />;
  }

  const user = session?.user;

  if (!user) {
    return (
      <div className="relative">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          className="flex flex-col items-center gap-0.5 text-[#282C3F] hover:text-[#FF3F6C] transition"
        >
          <User className="h-4 w-4" />
          <span className="hidden sm:inline text-[10px] font-bold uppercase tracking-wide">
            Profile
          </span>
        </button>

        {open && (
          <div className="absolute right-0 mt-3 w-56 border border-[#EAEAEC] bg-white p-4 shadow-xl z-50 space-y-3">
            <div>
              <p className="text-xs font-bold text-[#282C3F]">Welcome to VELMORA</p>
              <p className="text-[11px] text-[#696B79]">
                To access account and manage orders
              </p>
            </div>
            <div className="flex gap-2">
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="flex-1 rounded-sm border border-[#EAEAEC] py-2 text-center text-xs font-bold uppercase text-[#FF3F6C] hover:border-[#FF3F6C]"
              >
                Login
              </Link>
              <Link
                href="/register"
                onClick={() => setOpen(false)}
                className="flex-1 rounded-sm bg-[#FF3F6C] py-2 text-center text-xs font-bold uppercase text-white hover:bg-[#e6335e]"
              >
                Sign Up
              </Link>
            </div>
          </div>
        )}
      </div>
    );
  }

  const isAdmin = user.role === "ADMIN";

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
        className="flex flex-col items-center gap-0.5 text-[#282C3F] hover:text-[#FF3F6C] transition"
      >
        <User className="h-4 w-4" />
        <span className="hidden sm:inline max-w-20 truncate text-[10px] font-bold uppercase tracking-wide">
          {user.name || "Profile"}
        </span>
      </button>

      {open && (
        <div className="absolute right-0 mt-3 w-56 border border-[#EAEAEC] bg-white py-2 shadow-xl z-50">
          <div className="border-b border-[#EAEAEC] px-4 py-2.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-bold text-[#282C3F] truncate">
                {user.name}
              </p>
              <span className="rounded-sm bg-[#F5F5F6] px-1.5 py-0.5 text-[10px] font-bold text-[#282C3F]">
                {user.role}
              </span>
            </div>
            <p className="text-[11px] text-[#696B79] truncate">{user.email}</p>
          </div>

          <Link
            href="/orders"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-[#282C3F] hover:bg-[#F5F5F6]"
          >
            <Package className="h-3.5 w-3.5 text-[#696B79]" /> My Orders
          </Link>
          <Link
            href="/wishlist"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-[#282C3F] hover:bg-[#F5F5F6]"
          >
            <Heart className="h-3.5 w-3.5 text-[#FF3F6C]" /> Wishlist
          </Link>
          <Link
            href="/account"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-[#282C3F] hover:bg-[#F5F5F6]"
          >
            <User className="h-3.5 w-3.5 text-[#696B79]" /> Profile
          </Link>

          {isAdmin && (
            <Link
              href="/admin"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 px-4 py-2 text-xs font-bold text-[#B78B55] hover:bg-[#F5F5F6]"
            >
              <Shield className="h-3.5 w-3.5" /> Admin Panel
            </Link>
          )}

          <button
            type="button"
            onClick={handleLogout}
            className="mt-1 flex w-full items-center gap-2.5 border-t border-[#EAEAEC] px-4 py-2 text-left text-xs font-bold text-[#FF3F6C] hover:bg-[#F5F5F6]"
          >
            <LogOut className="h-3.5 w-3.5" /> Logout
          </button>
        </div>
      )}
    </div>
  );
}
