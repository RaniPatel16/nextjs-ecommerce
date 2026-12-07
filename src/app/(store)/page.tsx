import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Truck, RotateCcw } from "lucide-react";
import { getFilterOptions, getHomeProducts } from "@/lib/services/product.service";
import { ProductCard } from "@/components/store/ProductCard";

export const revalidate = 60;

export default async function HomePage() {
  const [{ featured, newArrivals }, { categories }] = await Promise.all([
    getHomeProducts(),
    getFilterOptions(),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-16">
      <section className="grid grid-cols-1 items-center gap-10 rounded-3xl border border-stone-200 bg-white p-8 shadow-sm lg:grid-cols-12 lg:p-12">
        <div className="lg:col-span-7 space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3.5 py-1 text-xs font-semibold text-teal-800">
            <span className="h-2 w-2 rounded-full bg-orange-500" />
            Curated Essentials &bull; Cash on Delivery
          </span>

          <h1 className="text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl leading-tight">
            Everyday Tech, Wardrobe &amp; Living — Thoughtfully Curated.
          </h1>

          <p className="max-w-xl text-base text-stone-600 leading-relaxed">
            Shop verified products from trusted brands with zero upfront payment
            risk, live delivery milestones, and effortless 7-day returns.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/products"
              className="rounded-full bg-teal-700 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-800 transition"
            >
              Shop Collection
            </Link>
            <Link
              href="/categories"
              className="rounded-full border border-stone-300 bg-stone-50 px-6 py-3 text-sm font-semibold text-stone-800 hover:bg-stone-100 transition"
            >
              Browse Categories
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          <Link
            href="/categories/electronics"
            className="rounded-2xl bg-teal-50/70 p-4 border border-teal-100 hover:border-teal-400 transition text-center"
          >
            <div className="relative mx-auto h-24 w-full">
              <Image
                src="/images/products/laptop.svg"
                alt="Electronics"
                fill
                sizes="180px"
                className="object-contain"
              />
            </div>
            <p className="mt-2 text-xs font-bold uppercase tracking-wider text-teal-900">
              Electronics
            </p>
          </Link>

          <Link
            href="/categories/fashion"
            className="rounded-2xl bg-orange-50/70 p-4 border border-orange-100 hover:border-orange-400 transition text-center"
          >
            <div className="relative mx-auto h-24 w-full">
              <Image
                src="/images/products/fashion.svg"
                alt="Fashion"
                fill
                sizes="180px"
                className="object-contain"
              />
            </div>
            <p className="mt-2 text-xs font-bold uppercase tracking-wider text-orange-900">
              Fashion
            </p>
          </Link>

          <Link
            href="/categories/home"
            className="rounded-2xl bg-emerald-50/70 p-4 border border-emerald-100 hover:border-emerald-400 transition text-center"
          >
            <div className="relative mx-auto h-24 w-full">
              <Image
                src="/images/products/kitchen.svg"
                alt="Home & Kitchen"
                fill
                sizes="180px"
                className="object-contain"
              />
            </div>
            <p className="mt-2 text-xs font-bold uppercase tracking-wider text-emerald-900">
              Home &amp; Kitchen
            </p>
          </Link>

          <Link
            href="/products?sort=rating"
            className="rounded-2xl bg-stone-100 p-4 border border-stone-200 hover:border-stone-400 transition text-center"
          >
            <div className="relative mx-auto h-24 w-full">
              <Image
                src="/images/products/audio.svg"
                alt="Top Rated"
                fill
                sizes="180px"
                className="object-contain"
              />
            </div>
            <p className="mt-2 text-xs font-bold uppercase tracking-wider text-stone-800">
              Top Rated
            </p>
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="flex items-center gap-3 rounded-2xl border border-stone-200 bg-white p-4">
          <Truck className="h-5 w-5 text-teal-700 shrink-0" />
          <div>
            <p className="text-sm font-semibold text-stone-900">Fast COD Shipping</p>
            <p className="text-xs text-stone-500">Free delivery on orders $50+</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-2xl border border-stone-200 bg-white p-4">
          <RotateCcw className="h-5 w-5 text-orange-600 shrink-0" />
          <div>
            <p className="text-sm font-semibold text-stone-900">7-Day Returns</p>
            <p className="text-xs text-stone-500">Request returns right from My Orders</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-2xl border border-stone-200 bg-white p-4">
          <ShieldCheck className="h-5 w-5 text-teal-700 shrink-0" />
          <div>
            <p className="text-sm font-semibold text-stone-900">Verified Reviews</p>
            <p className="text-xs text-stone-500">Reviews only from delivered buyers</p>
          </div>
        </div>
      </section>

      {categories.length > 0 && (
        <section>
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-stone-900">Browse Collections</h2>
            <Link
              href="/categories"
              className="text-sm font-semibold text-teal-700 hover:underline"
            >
              All collections &rarr;
            </Link>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                href={`/categories/${cat.name}`}
                className="rounded-2xl border border-stone-200 bg-white p-5 hover:border-teal-600 hover:shadow-sm transition"
              >
                <h3 className="text-lg font-bold capitalize text-stone-900">
                  {cat.name}
                </h3>
                <p className="mt-1 text-xs text-stone-500 capitalize">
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
            <h2 className="text-2xl font-bold text-stone-900">Featured Picks</h2>
            <Link
              href="/products?sort=rating"
              className="text-sm font-semibold text-teal-700 hover:underline"
            >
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
            <h2 className="text-2xl font-bold text-stone-900">Just Landed</h2>
            <Link
              href="/products?sort=newest"
              className="text-sm font-semibold text-teal-700 hover:underline"
            >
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
