import Link from "next/link";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <section className="rounded-2xl bg-gray-900 px-6 py-16 text-white sm:px-12">
        <span className="inline-block rounded-full bg-amber-500/20 px-3 py-1 text-xs font-semibold text-amber-300">
          Cash on Delivery • Free Shipping Over $50
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
          Quality Tech, Apparel &amp; Home Essentials
        </h1>
        <p className="mt-4 max-w-2xl text-base text-gray-300 sm:text-lg">
          Shop curated products with instant cart persistence, verified customer
          reviews, and transparent order tracking.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/products"
            className="rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-gray-950 hover:bg-amber-400 transition"
          >
            Browse Products
          </Link>
          <Link
            href="/categories"
            className="rounded-lg border border-gray-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-800 transition"
          >
            Explore Categories
          </Link>
        </div>
      </section>
    </div>
  );
}
