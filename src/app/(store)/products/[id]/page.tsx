import { Suspense } from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Star, ShieldCheck, Truck } from "lucide-react";
import {
  getProductById,
  getStaticProductIds,
} from "@/lib/services/product.service";
import { ProductDetailActions } from "@/components/store/ProductDetailActions";
import { RelatedProducts } from "@/components/store/RelatedProducts";
import { ReviewsSection } from "@/components/store/ReviewsSection";

export const revalidate = 60;

export async function generateStaticParams() {
  const ids = await getStaticProductIds(20);
  return ids.map((id) => ({ id }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProductById(id);
  if (!product) {
    notFound();
  }

  const imageSrc = product.images[0] || "/images/products/apex-phone-15-pro.jpg";

  return (
    <div className="space-y-12">
      {/* Top Breadcrumb Bar */}
      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-xs text-stone-500">
        <Link href="/products" className="font-medium hover:text-rose-900">
          Catalog
        </Link>
        <span>/</span>
        <Link
          href={`/categories/${product.category}`}
          className="capitalize font-medium hover:text-rose-900"
        >
          {product.category}
        </Link>
        <span>/</span>
        <Link
          href={`/categories/${product.category}/${product.subCategory}`}
          className="capitalize font-medium hover:text-rose-900"
        >
          {product.subCategory}
        </Link>
        <span>/</span>
        <span className="font-semibold text-stone-900 truncate">
          {product.name}
        </span>
      </div>

      {/* Main Split Showcase */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
        <div className="md:col-span-6 space-y-4">
          <div className="rounded-3xl border border-stone-200 bg-white p-8 flex items-center justify-center">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src={imageSrc}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain"
                priority
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="flex items-center gap-2 rounded-xl border border-stone-200 bg-white p-3">
              <Truck className="h-4 w-4 text-rose-900 shrink-0" />
              <span>Cash on Delivery available</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-stone-200 bg-white p-3">
              <ShieldCheck className="h-4 w-4 text-amber-600 shrink-0" />
              <span>7-day return guarantee</span>
            </div>
          </div>
        </div>

        {/* Elevated Purchase Card */}
        <div className="md:col-span-6 rounded-3xl border border-stone-200 bg-white p-6 space-y-5 h-fit shadow-sm">
          <div className="flex items-center justify-between">
            <span className="rounded-md bg-rose-50 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-rose-900">
              {product.brand}
            </span>
            <div className="flex items-center gap-1.5 text-sm">
              <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
              <span className="font-bold text-stone-900">
                {product.rating.toFixed(1)}
              </span>
              <span className="text-stone-400">({product.numReviews})</span>
            </div>
          </div>

          <div>
            <h1 className="text-2xl font-bold text-stone-900 sm:text-3xl">
              {product.name}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              {product.description}
            </p>
          </div>

          <div className="flex items-baseline justify-between border-y border-stone-100 py-4">
            <span className="text-3xl font-bold text-stone-900">
              ${product.price.toFixed(2)}
            </span>
            {product.stock > 0 ? (
              <span className="rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-900">
                {product.stock} units ready
              </span>
            ) : (
              <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700">
                Out of stock
              </span>
            )}
          </div>

          <ProductDetailActions product={product} />
        </div>
      </div>

      <Suspense
        fallback={
          <div className="h-40 animate-pulse rounded-2xl bg-stone-100" />
        }
      >
        <ReviewsSection
          productId={product._id}
          averageRating={product.rating}
          numReviews={product.numReviews}
        />
      </Suspense>

      <Suspense
        fallback={
          <div className="h-48 animate-pulse rounded-2xl bg-stone-100" />
        }
      >
        <RelatedProducts productId={product._id} category={product.category} />
      </Suspense>
    </div>
  );
}
