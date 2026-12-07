import Link from "next/link";
import Image from "next/image";
import { Star } from "lucide-react";
import type { ProductDTO } from "@/types";
import { WishlistButton } from "./WishlistButton";

export function ProductCard({ product }: { product: ProductDTO }) {
  const imageSrc = product.images[0] || "/images/products/mobile.svg";

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md transition">
      <div className="absolute right-3 top-3 z-10">
        <WishlistButton productId={product._id} />
      </div>

      <Link href={`/products/${product._id}`} className="block bg-[#f4f1ea] p-5">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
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
        <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider">
          <span className="rounded-full bg-teal-50 px-2 py-0.5 text-teal-800">
            {product.category}
          </span>
          <span className="text-stone-500">{product.brand}</span>
        </div>

        <Link
          href={`/products/${product._id}`}
          className="mt-2 font-semibold text-stone-900 hover:text-teal-700 line-clamp-1"
        >
          {product.name}
        </Link>

        <div className="mt-1.5 flex items-center gap-1 text-xs text-stone-600">
          <Star className="h-3.5 w-3.5 fill-orange-500 text-orange-500" />
          <span className="font-medium">{product.rating.toFixed(1)}</span>
          <span className="text-stone-400">({product.numReviews})</span>
        </div>

        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-lg font-bold text-stone-900">
            ${product.price.toFixed(2)}
          </span>
          {product.stock > 0 ? (
            <span className="text-xs font-semibold text-teal-800 bg-teal-50 px-2.5 py-0.5 rounded-full">
              In Stock
            </span>
          ) : (
            <span className="text-xs font-semibold text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full">
              Out of Stock
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
