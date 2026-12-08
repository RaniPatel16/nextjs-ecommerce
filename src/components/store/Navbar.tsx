import Link from "next/link";
import Image from "next/image";
import { Heart, Search } from "lucide-react";
import { NavLinks } from "./NavLinks";
import { CartBadge } from "./CartBadge";
import { MobileMenu } from "./MobileMenu";
import { UserMenu } from "./UserMenu";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#EAEAEC] shadow-[0_2px_10px_rgba(40,44,63,0.04)]">
      {/* Section A — Announcement Bar */}
      <div className="bg-[#20242F] px-4 py-1.5 text-center text-[11px] font-semibold tracking-[0.18em] uppercase text-white">
        THE VELMORA EDIT — EXPLORE THE LATEST COLLECTIONS
      </div>

      {/* Section B — Main Fashion Marketplace Header */}
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6 lg:gap-8">
          <MobileMenu />
          <Link href="/" className="shrink-0 flex items-center">
            <Image
              src="/images/logo.svg"
              alt="VELMORA Logo"
              width={154}
              height={34}
              priority
            />
          </Link>
          <NavLinks />
        </div>

        <div className="flex flex-1 items-center justify-end gap-4 lg:gap-6">
          {/* Desktop Search Bar */}
          <form
            action="/products"
            method="GET"
            className="hidden md:flex w-full max-w-xs lg:max-w-sm items-center rounded-sm border border-[#EAEAEC] bg-[#F5F5F6] px-3 py-2 focus-within:border-[#282C3F] focus-within:bg-white transition"
          >
            <Search className="h-4 w-4 text-[#696B79] shrink-0" />
            <input
              type="text"
              name="search"
              placeholder="Search for products, brands and more"
              aria-label="Search for products, brands and more"
              className="w-full bg-transparent pl-2.5 text-xs text-[#282C3F] placeholder:text-[#696B79] focus:outline-none"
            />
          </form>

          {/* Action Icons: Profile, Wishlist, Bag */}
          <div className="flex items-center gap-4 sm:gap-5">
            <UserMenu />

            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="flex flex-col items-center gap-0.5 text-[#282C3F] hover:text-[#FF3F6C] transition"
            >
              <Heart className="h-4 w-4" />
              <span className="hidden sm:inline text-[10px] font-bold uppercase tracking-wide">
                Wishlist
              </span>
            </Link>

            <CartBadge />
          </div>
        </div>
      </div>
    </header>
  );
}
