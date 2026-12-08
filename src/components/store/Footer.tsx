import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-stone-200 bg-white text-stone-600">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 rounded-3xl bg-teal-900 p-8 text-white md:flex-row md:items-center">
          <div className="max-w-md">
            <h2 className="text-xl font-bold tracking-tight">
              VelvetCart Curated Shopping
            </h2>
            <p className="mt-1.5 text-sm text-teal-100">
              Every order ships with Cash on Delivery protection and 7-day
              hassle-free returns.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/products"
              className="rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-teal-900 hover:bg-teal-50 transition"
            >
              Shop Catalog
            </Link>
            <Link
              href="/orders"
              className="rounded-xl border border-teal-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 transition"
            >
              Track Orders
            </Link>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-stone-200 pt-6 text-xs text-stone-500 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} VelvetCart. Built with Next.js App Router.</p>
          <div className="flex flex-wrap gap-5 font-medium text-stone-700">
            <Link href="/products" className="hover:text-teal-700">
              Catalog
            </Link>
            <Link href="/categories" className="hover:text-teal-700">
              Collections
            </Link>
            <Link href="/about" className="hover:text-teal-700">
              About
            </Link>
            <Link href="/contact" className="hover:text-teal-700">
              Support
            </Link>
            <Link href="/terms" className="hover:text-teal-700">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
