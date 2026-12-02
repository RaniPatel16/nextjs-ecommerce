import Link from "next/link";
import { getFilterOptions, getHomeProducts } from "@/lib/services/product.service";
import { ProductCard } from "@/components/store/ProductCard";

export const revalidate = 60;

export default async function HomePage() {
  const [{ featured, newArrivals }, { categories }] = await Promise.all([
    getHomeProducts(),
    getFilterOptions(),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-14">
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

      {categories.length > 0 && (
        <section>
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">Shop by Category</h2>
            <Link href="/categories" className="text-sm font-semibold text-amber-600 hover:underline">
              View all &rarr;
            </Link>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                href={`/categories/${cat.name}`}
                className="rounded-xl border border-gray-200 bg-gray-50 p-5 hover:border-amber-500 hover:bg-amber-50/40 transition"
              >
                <h3 className="text-lg font-semibold capitalize text-gray-900">
                  {cat.name}
                </h3>
                <p className="mt-1 text-xs text-gray-500 capitalize">
                  {cat.subCategories.join(" • ")}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {featured.length > 0 && (
        <section>
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">Featured Products</h2>
            <Link href="/products?sort=rating" className="text-sm font-semibold text-amber-600 hover:underline">
              See top rated &rarr;
            </Link>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </section>
      )}

      {newArrivals.length > 0 && (
        <section>
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">New Arrivals</h2>
            <Link href="/products?sort=newest" className="text-sm font-semibold text-amber-600 hover:underline">
              Shop latest &rarr;
            </Link>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {newArrivals.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
