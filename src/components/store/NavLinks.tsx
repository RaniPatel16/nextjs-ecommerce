"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";

const PRIMARY_LINKS = [
  { href: "/categories/fashion/mens", label: "MEN" },
  { href: "/categories/fashion/womens", label: "WOMEN" },
  { href: "/categories/home", label: "HOME & LIVING" },
  { href: "/categories/electronics", label: "ELECTRONICS" },
  { href: "/products", label: "SHOP" },
];

const MORE_LINKS = [
  { href: "/categories", label: "All Categories" },
  { href: "/about", label: "About VELMORA" },
  { href: "/contact", label: "Customer Support" },
  { href: "/terms", label: "Terms & Conditions" },
];

export function NavLinks() {
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);

  return (
    <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6">
      {PRIMARY_LINKS.map((link) => {
        const isActive =
          pathname === link.href ||
          (link.href === "/products" && pathname.startsWith("/products"));

        return (
          <Link
            key={link.href}
            href={link.href}
            className={`border-b-2 py-6 text-xs font-bold tracking-wider transition-colors whitespace-nowrap ${
              isActive
                ? "border-[#FF3F6C] text-[#282C3F]"
                : "border-transparent text-[#282C3F] hover:border-[#FF3F6C]"
            }`}
          >
            {link.label}
          </Link>
        );
      })}

      <div
        className="relative"
        onMouseEnter={() => setMoreOpen(true)}
        onMouseLeave={() => setMoreOpen(false)}
      >
        <button
          type="button"
          onClick={() => setMoreOpen((v) => !v)}
          aria-expanded={moreOpen}
          className="inline-flex items-center gap-1 border-b-2 border-transparent py-6 text-xs font-bold tracking-wider text-[#282C3F] hover:border-[#B78B55] whitespace-nowrap"
        >
          MORE <ChevronDown className="h-3.5 w-3.5" />
        </button>

        {moreOpen && (
          <div className="absolute left-0 top-full w-48 border border-[#EAEAEC] bg-white py-2 shadow-lg z-50">
            {MORE_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMoreOpen(false)}
                className="block px-4 py-2 text-xs font-medium text-[#282C3F] hover:bg-[#F5F5F6] hover:text-[#FF3F6C]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
