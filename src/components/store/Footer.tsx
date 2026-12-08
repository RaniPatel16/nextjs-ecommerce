import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[#EAEAEC] bg-[#F5F5F6] text-[#696B79]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#282C3F]">
              Online Shopping
            </h3>
            <ul className="mt-4 space-y-2 text-xs">
              <li>
                <Link href="/categories/fashion/mens" className="hover:text-[#282C3F]">
                  Men
                </Link>
              </li>
              <li>
                <Link href="/categories/fashion/womens" className="hover:text-[#282C3F]">
                  Women
                </Link>
              </li>
              <li>
                <Link href="/categories/home" className="hover:text-[#282C3F]">
                  Home &amp; Living
                </Link>
              </li>
              <li>
                <Link href="/categories/electronics" className="hover:text-[#282C3F]">
                  Electronics
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-[#282C3F]">
                  All Products
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#282C3F]">
              Customer Policies
            </h3>
            <ul className="mt-4 space-y-2 text-xs">
              <li>
                <Link href="/contact" className="hover:text-[#282C3F]">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#282C3F]">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/orders" className="hover:text-[#282C3F]">
                  Track Orders
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="hover:text-[#282C3F]">
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-[#282C3F]">
                  Shopping Bag
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#282C3F]">
              About VELMORA
            </h3>
            <ul className="mt-4 space-y-2 text-xs">
              <li>
                <Link href="/about" className="hover:text-[#282C3F]">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="/categories" className="hover:text-[#282C3F]">
                  Collections Directory
                </Link>
              </li>
            </ul>
            <p className="mt-4 text-xs leading-relaxed">
              VELMORA — Discover Your Everyday Style. Curated fashion, home
              living, and electronics with Cash on Delivery.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#282C3F]">
              The VELMORA Promise
            </h3>
            <div className="mt-4 space-y-3 text-xs">
              <p>
                <strong className="text-[#282C3F]">100% ORIGINAL</strong>{" "}
                curated products across fashion, electronics &amp; home.
              </p>
              <p>
                <strong className="text-[#282C3F]">Return within 7 days</strong>{" "}
                of receiving your delivered order.
              </p>
              <p>
                <strong className="text-[#282C3F]">Cash on Delivery</strong>{" "}
                with free shipping over $50.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-[#EAEAEC] pt-6 text-xs sm:flex-row">
          <p>&copy; {new Date().getFullYear()} VELMORA. All rights reserved.</p>
          <p className="font-medium text-[#282C3F]">Discover Your Everyday Style.</p>
        </div>
      </div>
    </footer>
  );
}
