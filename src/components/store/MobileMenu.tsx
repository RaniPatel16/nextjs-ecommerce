"use client";

import { useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { Menu, Search, X } from "lucide-react";

const MOBILE_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "All Products" },
  { href: "/categories/fashion/mens", label: "Men" },
  { href: "/categories/fashion/womens", label: "Women" },
  { href: "/categories/home", label: "Home & Living" },
  { href: "/categories/electronics", label: "Electronics" },
  { href: "/categories", label: "All Collections" },
  { href: "/about", label: "About VELMORA" },
  { href: "/contact", label: "Support" },
];

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const { data: session } = useSession();
  const isLoggedIn = Boolean(session?.user);
  const isAdmin = session?.user?.role === "ADMIN";

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        className="rounded-sm border border-[#EAEAEC] p-2 text-[#282C3F] hover:bg-[#F5F5F6]"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {open && (
        <div className="absolute left-0 right-0 top-full z-50 border-b border-[#EAEAEC] bg-white px-4 py-4 shadow-xl space-y-3">
          <form
            action="/products"
            method="GET"
            className="flex items-center rounded-sm border border-[#EAEAEC] bg-[#F5F5F6] px-3 py-2"
          >
            <Search className="h-4 w-4 text-[#696B79]" />
            <input
              type="text"
              name="search"
              placeholder="Search products..."
              className="w-full bg-transparent pl-2 text-xs text-[#282C3F] focus:outline-none"
            />
          </form>

          <nav className="flex flex-col gap-1">
            {MOBILE_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#282C3F] hover:bg-[#F5F5F6]"
              >
                {item.label}
              </Link>
            ))}

            {isLoggedIn ? (
              <>
                <Link
                  href="/orders"
                  onClick={() => setOpen(false)}
                  className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#282C3F] hover:bg-[#F5F5F6]"
                >
                  My Orders
                </Link>
                <Link
                  href="/wishlist"
                  onClick={() => setOpen(false)}
                  className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#282C3F] hover:bg-[#F5F5F6]"
                >
                  Wishlist
                </Link>
                {isAdmin && (
                  <Link
                    href="/admin"
                    onClick={() => setOpen(false)}
                    className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#B78B55] hover:bg-[#F5F5F6]"
                  >
                    Admin Panel
                  </Link>
                )}
              </>
            ) : (
              <div className="mt-2 flex gap-2 px-3">
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-sm border border-[#EAEAEC] py-2 text-center text-xs font-bold uppercase text-[#282C3F]"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-sm bg-[#FF3F6C] py-2 text-center text-xs font-bold uppercase text-white"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </nav>
        </div>
      )}
    </div>
  );
}
