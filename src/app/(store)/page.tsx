import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { getHomeProducts } from "@/lib/services/product.service";
import { ProductCard } from "@/components/store/ProductCard";

export const revalidate = 60;

const CATEGORY_TILES = [
  {
    title: "Men's Fashion",
    subtitle: "Tailored Shirts & Chinos",
    href: "/categories/fashion/mens",
    image: "/images/products/cotton-oxford-shirt.jpg",
  },
  {
    title: "Women's Fashion",
    subtitle: "Tunics & Everyday Knits",
    href: "/categories/fashion/womens",
    image: "/images/products/linen-tunic.jpg",
  },
  {
    title: "Electronics",
    subtitle: "Phones, Audio & Ultrabooks",
    href: "/categories/electronics",
    image: "/images/products/pulse-anc-headphones.jpg",
  },
  {
    title: "Home & Living",
    subtitle: "Kitchen & Warm Lighting",
    href: "/categories/home",
    image: "/images/products/espresso-kettle.jpg",
  },
];

export default async function HomePage() {
  const { featured, newArrivals } = await getHomeProducts();

  return (
    <div className="bg-white">
      {/* Section C — Hero Campaign */}
      <section className="bg-[#20242F] text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-16">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#B78B55]">
              VELMORA &bull; Discover Your Everyday Style
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl leading-[1.08]">
              STYLE THAT DEFINES YOU.
            </h1>
            <p className="max-w-lg text-sm sm:text-base text-gray-300 leading-relaxed">
              Discover fashion, lifestyle essentials and everything that makes
              everyday living better.
            </p>
            <div className="flex flex-wrap gap-4 pt-1">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-sm bg-[#FF3F6C] px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-white hover:bg-[#e6335e] transition"
              >
                EXPLORE COLLECTIONS <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/categories"
                className="inline-flex items-center rounded-sm border border-white/30 px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-white hover:bg-white/10 transition"
              >
                Browse Categories
              </Link>
            </div>
          </div>

          {/* Right Editorial Lifestyle Showcase Collage */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-3">
            <Link
              href="/categories/fashion/mens"
              className="group relative aspect-[4/3] overflow-hidden rounded-sm bg-[#F5F5F6]"
            >
              <Image
                src="/images/products/cotton-oxford-shirt.jpg"
                alt="Men's Fashion"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-contain p-3 group-hover:scale-105 transition-transform"
                priority
              />
              <span className="absolute bottom-2 left-2 bg-[#20242F]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                Menswear
              </span>
            </Link>
            <Link
              href="/categories/fashion/womens"
              className="group relative aspect-[4/3] overflow-hidden rounded-sm bg-[#F5F5F6]"
            >
              <Image
                src="/images/products/knit-cardigan.jpg"
                alt="Women's Fashion"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover group-hover:scale-105 transition-transform"
                priority
              />
              <span className="absolute bottom-2 left-2 bg-[#20242F]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                Womenswear
              </span>
            </Link>
            <Link
              href="/categories/electronics"
              className="group relative aspect-[4/3] overflow-hidden rounded-sm bg-[#F5F5F6]"
            >
              <Image
                src="/images/products/pulse-anc-headphones.jpg"
                alt="Electronics"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-contain p-3 group-hover:scale-105 transition-transform"
              />
              <span className="absolute bottom-2 left-2 bg-[#20242F]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                Electronics
              </span>
            </Link>
            <Link
              href="/categories/home"
              className="group relative aspect-[4/3] overflow-hidden rounded-sm bg-[#F5F5F6]"
            >
              <Image
                src="/images/products/espresso-kettle.jpg"
                alt="Home & Living"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover group-hover:scale-105 transition-transform"
              />
              <span className="absolute bottom-2 left-2 bg-[#20242F]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                Home &amp; Living
              </span>
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-16">
        {/* Section D — Shop By Category */}
        <section className="space-y-6">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#B78B55]">
                Curated Departments
              </p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#282C3F] uppercase">
                Shop By Category
              </h2>
            </div>
            <Link
              href="/categories"
              className="text-xs font-bold uppercase tracking-wider text-[#FF3F6C] hover:underline"
            >
              View All &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {CATEGORY_TILES.map((cat) => (
              <Link
                key={cat.title}
                href={cat.href}
                className="group relative overflow-hidden rounded-sm border border-[#EAEAEC] bg-[#F5F5F6]"
              >
                <div className="relative aspect-[4/5] w-full p-4">
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="border-t border-[#EAEAEC] bg-white p-3.5 text-center">
                  <h3 className="text-sm font-bold uppercase tracking-wide text-[#282C3F] group-hover:text-[#FF3F6C]">
                    {cat.title}
                  </h3>
                  <p className="mt-0.5 text-[11px] text-[#696B79]">{cat.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Section E — Trending Products */}
        {featured.length > 0 && (
          <section className="space-y-6">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF3F6C]">
                  Most Loved
                </p>
                <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#282C3F] uppercase">
                  Trending Products
                </h2>
              </div>
              <Link
                href="/products?sort=rating"
                className="text-xs font-bold uppercase tracking-wider text-[#FF3F6C] hover:underline"
              >
                Shop All &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {featured.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </section>
        )}

        {/* Section F — Promotional Campaign Banners */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Link
            href="/categories/fashion"
            className="group relative overflow-hidden rounded-sm bg-[#20242F] p-7 text-white flex flex-col justify-between min-h-48"
          >
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B78B55]">
                Fashion Edit
              </p>
              <h3 className="mt-2 text-xl font-extrabold uppercase tracking-tight">
                THE NEW SEASON EDIT
              </h3>
              <p className="mt-1.5 text-xs text-gray-300">
                Crisp shirts, relaxed chinos, and lightweight knitwear.
              </p>
            </div>
            <span className="mt-6 text-xs font-bold uppercase tracking-widest text-[#FF3F6C] group-hover:translate-x-1 transition-transform">
              Shop Fashion &rarr;
            </span>
          </Link>

          <Link
            href="/categories/home"
            className="group relative overflow-hidden rounded-sm border border-[#EAEAEC] bg-[#F5F5F6] p-7 text-[#282C3F] flex flex-col justify-between min-h-48"
          >
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B78B55]">
                Home &amp; Kitchen
              </p>
              <h3 className="mt-2 text-xl font-extrabold uppercase tracking-tight">
                EVERYDAY ESSENTIALS
              </h3>
              <p className="mt-1.5 text-xs text-[#696B79]">
                Precision pour-over kettles and minimalist ambient lighting.
              </p>
            </div>
            <span className="mt-6 text-xs font-bold uppercase tracking-widest text-[#282C3F] group-hover:text-[#FF3F6C] transition-colors">
              Explore Home &rarr;
            </span>
          </Link>

          <Link
            href="/categories/electronics"
            className="group relative overflow-hidden rounded-sm bg-[#282C3F] p-7 text-white flex flex-col justify-between min-h-48"
          >
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF3F6C]">
                Smart Tech
              </p>
              <h3 className="mt-2 text-xl font-extrabold uppercase tracking-tight">
                UPGRADE YOUR LIFESTYLE
              </h3>
              <p className="mt-1.5 text-xs text-gray-300">
                Ultrabooks, studio audio, and flagship 5G smartphones.
              </p>
            </div>
            <span className="mt-6 text-xs font-bold uppercase tracking-widest text-[#B78B55] group-hover:translate-x-1 transition-transform">
              Shop Tech &rarr;
            </span>
          </Link>
        </section>

        {/* Section G — Curated Collections */}
        {newArrivals.length > 0 && (
          <section className="space-y-6">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#B78B55]">
                  New Arrivals
                </p>
                <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#282C3F] uppercase">
                  Curated Collections
                </h2>
              </div>
              <Link
                href="/products?sort=newest"
                className="text-xs font-bold uppercase tracking-wider text-[#FF3F6C] hover:underline"
              >
                Explore All &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {newArrivals.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
