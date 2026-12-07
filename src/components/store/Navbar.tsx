import Link from "next/link";
import Image from "next/image";
import { NavLinks } from "./NavLinks";
import { CartBadge } from "./CartBadge";
import { MobileMenu } from "./MobileMenu";
import { UserMenu } from "./UserMenu";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/95 backdrop-blur">
      <div className="bg-teal-800 px-4 py-1.5 text-center text-xs font-medium tracking-wide text-teal-50">
        Free Cash-on-Delivery Shipping Over $50 &bull; 7-Day Hassle-Free Returns
      </div>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-7">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/images/logo.svg"
              alt="VelvetCart Logo"
              width={160}
              height={38}
              priority
            />
          </Link>
          <NavLinks />
        </div>

        <div className="flex items-center gap-3">
          <CartBadge />
          <UserMenu />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
