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
      {/* Breadcrumb Navigation */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 border-b border-[#EAEAEC] pb-3 text-xs text-[#696B79]"
      >
        <Link href="/" className="hover:text-[#282C3F]">
          Home
        </Link>
        <span>/</span>
        <Link href="/products" className="hover:text-[#282C3F]">
          Products
        </Link>
        <span>/</span>
        <Link
          href={`/categories/${product.category}`}
          className="capitalize hover:text-[#282C3F]"
        >
          {product.category}
        </Link>
        <span>/</span>
        <Link
          href={`/categories/${product.category}/${product.subCategory}`}
          className="capitalize hover:text-[#282C3F]"
        >
          {product.subCategory}
        </Link>
        <span>/</span>
        <span className="font-bold text-[#282C3F] truncate">{product.name}</span>
      </nav>

      {/* Main Split Product Showcase */}
      <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
        {/* Left: Product Image Gallery */}
        <div className="md:col-span-6 space-y-4">
          <div className="rounded-sm border border-[#EAEAEC] bg-[#F5F5F6] p-6">
            <div className="relative aspect-[4/5] w-full">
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

          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((img, i) => (
                <div
                  key={i}
                  className="relative aspect-square rounded-sm border border-[#EAEAEC] bg-[#F5F5F6] p-2"
                >
                  <Image
                    src={img}
                    alt={`${product.name} view ${i + 1}`}
                    fill
                    sizes="120px"
                    className="object-contain"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Info & Actions */}
        <div className="md:col-span-6 space-y-5">
          <div className="border-b border-[#EAEAEC] pb-4">
            <p className="text-sm font-extrabold uppercase tracking-wider text-[#282C3F]">
              {product.brand}
            </p>
            <h1 className="mt-1 text-xl font-normal text-[#696B79] sm:text-2xl">
              {product.name}
            </h1>

            <div className="mt-3 inline-flex items-center gap-2 rounded-sm border border-[#EAEAEC] px-2.5 py-1 text-xs">
              <span className="font-bold text-[#282C3F]">
                {product.rating.toFixed(1)}
              </span>
              <Star className="h-3.5 w-3.5 fill-[#FF3F6C] text-[#FF3F6C]" />
              <span className="text-[#EAEAEC]">|</span>
              <span className="text-[#696B79]">{product.numReviews} Ratings</span>
            </div>
          </div>

          <div className="flex items-baseline justify-between">
            <div>
              <span className="text-2xl font-extrabold text-[#282C3F]">
                ${product.price.toFixed(2)}
              </span>
              <p className="mt-0.5 text-[11px] font-semibold text-[#B78B55]">
                inclusive of all taxes &bull; Cash on Delivery eligible
              </p>
            </div>
            {product.stock > 0 ? (
              <span className="rounded-sm bg-[#F5F5F6] px-2.5 py-1 text-xs font-bold uppercase text-[#282C3F]">
                {product.stock} in stock
              </span>
            ) : (
              <span className="rounded-sm bg-[#FF3F6C]/10 px-2.5 py-1 text-xs font-bold uppercase text-[#FF3F6C]">
                Out of stock
              </span>
            )}
          </div>

          <ProductDetailActions product={product} />

          <div className="border-t border-[#EAEAEC] pt-5 space-y-3">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#282C3F]">
              Product Details
            </h2>
            <p className="text-sm leading-relaxed text-[#696B79]">
              {product.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 border-t border-[#EAEAEC] pt-5 text-xs text-[#282C3F]">
            <div className="flex items-center gap-2 rounded-sm border border-[#EAEAEC] bg-[#F5F5F6] p-3">
              <Truck className="h-4 w-4 text-[#FF3F6C] shrink-0" />
              <span>Free COD over $50</span>
            </div>
            <div className="flex items-center gap-2 rounded-sm border border-[#EAEAEC] bg-[#F5F5F6] p-3">
              <ShieldCheck className="h-4 w-4 text-[#B78B55] shrink-0" />
              <span>Easy 7-day returns</span>
            </div>
          </div>
        </div>
      </div>

      <Suspense
        fallback={
          <div className="h-40 animate-pulse rounded-sm bg-[#F5F5F6]" />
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
          <div className="h-48 animate-pulse rounded-sm bg-[#F5F5F6]" />
        }
      >
        <RelatedProducts productId={product._id} category={product.category} />
      </Suspense>
    </div>
  );
}
