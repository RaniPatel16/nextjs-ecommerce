import Link from "next/link";
import Image from "next/image";
import { NavLinks } from "./NavLinks";
import { CartBadge } from "./CartBadge";
import { MobileMenu } from "./MobileMenu";
import { UserMenu } from "./UserMenu";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-stone-200">
      <div className="bg-rose-950 px-4 py-1 text-center text-[11px] font-medium tracking-wider uppercase text-amber-200">
        Cash on Delivery Nationwide &bull; Free Shipping Over $50 &bull; 7-Day Returns
      </div>

      <div className="mx-auto grid h-16 max-w-7xl grid-cols-3 items-center px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <MobileMenu />
          <Link
            href="/products"
            className="hidden md:inline-flex items-center rounded-lg border border-stone-200 bg-[#fbf9f6] px-3 py-1.5 text-xs font-semibold text-stone-700 hover:border-rose-800 hover:text-rose-900 transition"
          >
            Browse Catalog
          </Link>
        </div>

        <div className="flex justify-center">
          <Link href="/" className="flex items-center">
            <Image
              src="/images/logo.svg"
              alt="VelvetCart Logo"
              width={160}
              height={38}
              priority
            />
          </Link>
        </div>

        <div className="flex items-center justify-end gap-2.5">
          <CartBadge />
          <UserMenu />
        </div>
      </div>

      <div className="hidden md:block border-t border-stone-100 bg-[#fbf9f6]">
        <div className="mx-auto flex max-w-7xl justify-center px-4 sm:px-6 lg:px-8">
          <NavLinks />
        </div>
      </div>
    </header>
  );
}
