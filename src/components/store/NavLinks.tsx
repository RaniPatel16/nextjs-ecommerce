"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "All Products" },
  { href: "/categories/electronics", label: "Electronics" },
  { href: "/categories/fashion", label: "Fashion" },
  { href: "/categories/home", label: "Home & Living" },
  { href: "/categories", label: "Collections" },
  { href: "/about", label: "Our Story" },
  { href: "/contact", label: "Support" },
];

export function NavLinks() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main navigation" className="flex items-center gap-6">
      {LINKS.map((link) => {
        const isActive =
          link.href === "/"
            ? pathname === "/"
            : pathname === link.href ||
              (link.href === "/products" && pathname.startsWith("/products"));

        return (
          <Link
            key={link.href}
            href={link.href}
            className={`border-b-2 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
              isActive
                ? "border-teal-700 text-teal-800"
                : "border-transparent text-stone-600 hover:border-stone-300 hover:text-stone-900"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
