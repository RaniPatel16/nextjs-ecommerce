import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Search, Star } from "lucide-react";
import { getFilterOptions, getHomeProducts } from "@/lib/services/product.service";

export const revalidate = 60;

export default async function HomePage() {
  const [{ featured, newArrivals }, { categories }] = await Promise.all([
    getHomeProducts(),
    getFilterOptions(),
  ]);

  const spotlight = featured[0] ?? newArrivals[0];
  const trendingList = newArrivals.slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-14">
      {/* 3-Panel Asymmetric Editorial Hero */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Panel 1: Tall Spotlight Card */}
        <div className="lg:col-span-4 rounded-3xl bg-rose-950 p-6 text-white flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-rose-200">
            <span>Editor&apos;s Spotlight</span>
            <span className="rounded-full bg-amber-600 px-2.5 py-0.5 text-[10px] text-white">
              COD Ready
            </span>
          </div>

          {spotlight ? (
            <Link
              href={`/products/${spotlight._id}`}
              className="group my-6 block rounded-2xl bg-white/10 p-5 hover:bg-white/15 transition"
            >
              <div className="relative h-48 w-full rounded-xl bg-white p-2">
                <Image
                  src={spotlight.images[0] || "/images/products/aerobook-14.jpg"}
                  alt={spotlight.name}
                  fill
                  sizes="320px"
                  className="object-contain group-hover:scale-105 transition-transform"
                  priority
                />
              </div>
              <div className="mt-4 flex items-end justify-between gap-2">
                <div>
                  <p className="text-xs uppercase tracking-wider text-rose-200">
                    {spotlight.brand}
                  </p>
                  <p className="font-bold text-white line-clamp-1">
                    {spotlight.name}
                  </p>
                </div>
                <span className="rounded-lg bg-white px-2.5 py-1 text-sm font-bold text-rose-950">
                  ${spotlight.price.toFixed(0)}
                </span>
              </div>
            </Link>
          ) : (
            <div className="my-6 h-48 rounded-2xl bg-white/10" />
          )}

          <Link
            href="/products"
            className="inline-flex items-center justify-between rounded-xl bg-white px-4 py-3 text-sm font-bold text-rose-950 hover:bg-rose-50 transition"
          >
            <span>Explore Full Catalog</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Panel 2: Center Manifesto + Inline Search + Key Stats */}
        <div className="lg:col-span-5 rounded-3xl border border-stone-200 bg-white p-7 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="inline-block rounded-md bg-amber-50 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-800">
              Curated Marketplace
            </span>
            <h1 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl leading-tight">
              Designed for Everyday Living, Delivered to Your Door.
            </h1>
            <p className="text-sm text-stone-600 leading-relaxed">
              Browse electronics, apparel, and home essentials with verified
              customer ratings, live stock updates, and Cash on Delivery checkout.
            </p>

            {/* Quick Inline Search */}
            <form action="/products" method="GET" className="pt-2">
              <div className="flex items-center rounded-xl border border-stone-300 bg-[#fbf9f6] p-1.5 focus-within:border-rose-800">
                <Search className="ml-2.5 h-4 w-4 text-stone-400" />
                <input
                  type="text"
                  name="search"
                  placeholder="Search phones, laptops, shirts..."
                  aria-label="Search products"
                  className="w-full bg-transparent px-3 py-1.5 text-sm text-stone-900 focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-rose-900 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-950 transition"
                >
                  Search
                </button>
              </div>
            </form>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3 border-t border-stone-100 pt-5 text-center">
            <div>
              <p className="text-xl font-bold text-stone-900">100%</p>
              <p className="text-[11px] text-stone-500">Cash on Delivery</p>
            </div>
            <div>
              <p className="text-xl font-bold text-stone-900">7 Days</p>
              <p className="text-[11px] text-stone-500">Return Window</p>
            </div>
            <div>
              <p className="text-xl font-bold text-stone-900">$50+</p>
              <p className="text-[11px] text-stone-500">Free Shipping</p>
            </div>
          </div>
        </div>

        {/* Panel 3: Right Vertical Trending Feed */}
        <div className="lg:col-span-3 rounded-3xl border border-stone-200 bg-white p-5 flex flex-col">
          <div className="flex items-center justify-between border-b border-stone-100 pb-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-stone-900">
              Just Arrived
            </h2>
            <Link
              href="/products?sort=newest"
              className="text-xs font-semibold text-rose-900 hover:underline"
            >
              View all
            </Link>
          </div>

          <div className="mt-3 flex-1 divide-y divide-stone-100">
            {trendingList.map((item) => (
              <Link
                key={item._id}
                href={`/products/${item._id}`}
                className="flex items-center gap-3 py-3 group"
              >
                <div className="relative h-14 w-14 shrink-0 rounded-xl bg-white border border-stone-100 p-1">
                  <Image
                    src={item.images[0] || "/images/products/apex-phone-15-pro.jpg"}
                    alt={item.name}
                    fill
                    sizes="56px"
                    className="object-contain"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-stone-900 group-hover:text-rose-900 truncate">
                    {item.name}
                  </p>
                  <p className="text-xs text-stone-500 capitalize">
                    {item.category} &bull; ${item.price.toFixed(2)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Horizontal Department & Subcategory Strip */}
      {categories.length > 0 && (
        <section className="rounded-2xl border border-stone-200 bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Shop Departments
            </span>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <div key={cat.name} className="flex items-center gap-1.5">
                  <Link
                    href={`/categories/${cat.name}`}
                    className="rounded-lg bg-rose-950 px-3 py-1.5 text-xs font-semibold capitalize text-white hover:bg-rose-900 transition"
                  >
                    {cat.name}
                  </Link>
                  {cat.subCategories.map((sub) => (
                    <Link
                      key={sub}
                      href={`/categories/${cat.name}/${sub}`}
                      className="rounded-lg border border-stone-200 bg-[#fbf9f6] px-2.5 py-1.5 text-xs font-medium capitalize text-stone-700 hover:border-rose-800 hover:text-rose-900 transition"
                    >
                      {sub}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Landscape Split Featured Cards (2-Column Wide Layout) */}
      {featured.length > 0 && (
        <section className="space-y-5">
          <div className="flex items-end justify-between border-b border-stone-200 pb-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
                Top Rated Selection
              </p>
              <h2 className="text-2xl font-bold text-stone-900">
                Customer Favorites
              </h2>
            </div>
            <Link
              href="/products?sort=rating"
              className="text-sm font-semibold text-rose-900 hover:underline"
            >
              Browse Top Rated &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {featured.map((product) => (
              <Link
                key={product._id}
                href={`/products/${product._id}`}
                className="group grid grid-cols-12 overflow-hidden rounded-2xl border border-stone-200 bg-white hover:border-rose-700 hover:shadow-md transition"
              >
                <div className="col-span-5 bg-white p-4 border-r border-stone-100 flex items-center justify-center">
                  <div className="relative h-36 w-full">
                    <Image
                      src={product.images[0] || "/images/products/apex-phone-15-pro.jpg"}
                      alt={product.name}
                      fill
                      sizes="220px"
                      className="object-contain group-hover:scale-105 transition-transform"
                    />
                  </div>
                </div>
                <div className="col-span-7 p-5 flex flex-col justify-between bg-[#fbf9f6]/60">
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                      <span>{product.brand}</span>
                      <span className="inline-flex items-center gap-1 text-stone-700">
                        <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                        {product.rating.toFixed(1)}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-lg font-bold text-stone-900 group-hover:text-rose-900 line-clamp-1">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-xs text-stone-600 line-clamp-2">
                      {product.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xl font-bold text-stone-900">
                      ${product.price.toFixed(2)}
                    </span>
                    <span className="text-xs font-semibold text-rose-900 group-hover:translate-x-0.5 transition-transform">
                      Inspect Item &rarr;
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Numbered Bento Grid for New Arrivals */}
      {newArrivals.length > 0 && (
        <section className="space-y-5">
          <div className="flex items-end justify-between border-b border-stone-200 pb-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-rose-900">
                Fresh Stock
              </p>
              <h2 className="text-2xl font-bold text-stone-900">New Arrivals</h2>
            </div>
            <Link
              href="/products?sort=newest"
              className="text-sm font-semibold text-rose-900 hover:underline"
            >
              All New Arrivals &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {newArrivals.map((product, index) => (
              <Link
                key={product._id}
                href={`/products/${product._id}`}
                className="group relative rounded-2xl border border-stone-200 bg-white p-4 hover:border-rose-700 transition"
              >
                <span className="inline-block rounded-md bg-rose-50 px-2 py-0.5 font-mono text-xs font-bold text-rose-900">
                  0{index + 1}
                </span>
                <div className="relative my-3 h-40 w-full rounded-xl bg-white p-2">
                  <Image
                    src={product.images[0] || "/images/products/apex-phone-15-pro.jpg"}
                    alt={product.name}
                    fill
                    sizes="240px"
                    className="object-contain group-hover:scale-105 transition-transform"
                  />
                </div>
                <p className="text-xs uppercase tracking-wider text-stone-500">
                  {product.category}
                </p>
                <h3 className="mt-0.5 font-bold text-stone-900 group-hover:text-rose-900 line-clamp-1">
                  {product.name}
                </h3>
                <p className="mt-2 text-base font-bold text-rose-900">
                  ${product.price.toFixed(2)}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
