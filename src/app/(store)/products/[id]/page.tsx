import { Suspense } from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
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

  const imageSrc = product.images[0] || "/images/products/mobile.svg";

  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 flex items-center justify-center">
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

        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs text-gray-500 uppercase tracking-wide">
            <Link href={`/categories/${product.category}`} className="hover:underline">
              {product.category}
            </Link>
            <span>/</span>
            <Link
              href={`/categories/${product.category}/${product.subCategory}`}
              className="hover:underline"
            >
              {product.subCategory}
            </Link>
            <span>&bull;</span>
            <span>{product.brand}</span>
          </div>

          <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>

          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            <span className="font-semibold text-gray-900">
              {product.rating.toFixed(1)}
            </span>
            <span>({product.numReviews} reviews)</span>
          </div>

          <div className="text-3xl font-bold text-gray-900">
            ${product.price.toFixed(2)}
          </div>

          <p className="text-sm leading-relaxed text-gray-600">
            {product.description}
          </p>

          <p className="text-sm font-medium">
            Availability:{" "}
            {product.stock > 0 ? (
              <span className="text-emerald-700">{product.stock} in stock</span>
            ) : (
              <span className="text-red-600">Out of stock</span>
            )}
          </p>

          <ProductDetailActions product={product} />
        </div>
      </div>

      <Suspense
        fallback={
          <div className="h-40 animate-pulse rounded-xl bg-gray-100" />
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
          <div className="h-48 animate-pulse rounded-xl bg-gray-100" />
        }
      >
        <RelatedProducts productId={product._id} category={product.category} />
      </Suspense>
    </div>
  );
}
