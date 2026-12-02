import Link from "next/link";
import Image from "next/image";
import { Star } from "lucide-react";
import type { ProductDTO } from "@/types";
import { WishlistButton } from "./WishlistButton";

export function ProductCard({ product }: { product: ProductDTO }) {
  const imageSrc = product.images[0] || "/images/products/mobile.svg";

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white hover:shadow-md transition">
      <div className="absolute right-3 top-3 z-10">
        <WishlistButton productId={product._id} />
      </div>

      <Link href={`/products/${product._id}`} className="block bg-gray-50 p-4">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
          <Image
            src={imageSrc}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-contain group-hover:scale-105 transition-transform"
          />
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between text-xs text-gray-500 uppercase tracking-wide">
          <span>{product.category}</span>
          <span>{product.brand}</span>
        </div>

        <Link
          href={`/products/${product._id}`}
          className="mt-1.5 font-semibold text-gray-900 hover:text-amber-600 line-clamp-1"
        >
          {product.name}
        </Link>

        <div className="mt-2 flex items-center gap-1 text-xs text-gray-600">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          <span>{product.rating.toFixed(1)}</span>
          <span className="text-gray-400">({product.numReviews})</span>
        </div>

        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-lg font-bold text-gray-900">
            ${product.price.toFixed(2)}
          </span>
          {product.stock > 0 ? (
            <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
              In Stock
            </span>
          ) : (
            <span className="text-xs font-medium text-red-700 bg-red-50 px-2 py-0.5 rounded-full">
              Out of Stock
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
