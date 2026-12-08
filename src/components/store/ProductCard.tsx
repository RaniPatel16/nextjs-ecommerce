import Link from "next/link";
import Image from "next/image";
import { Star } from "lucide-react";
import type { ProductDTO } from "@/types";
import { WishlistButton } from "./WishlistButton";

export function ProductCard({ product }: { product: ProductDTO }) {
  const imageSrc = product.images[0] || "/images/products/apex-phone-15-pro.jpg";

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white hover:border-rose-800 hover:shadow-md transition">
      <div className="relative bg-white p-5 border-b border-stone-100">
        <div className="flex items-center justify-between mb-2">
          <span className="rounded-md bg-rose-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-rose-900">
            {product.brand}
          </span>
          <WishlistButton productId={product._id} />
        </div>

        <Link href={`/products/${product._id}`} className="block">
          <div className="relative aspect-[4/3] w-full">
            <Image
              src={imageSrc}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-contain group-hover:scale-105 transition-transform"
            />
          </div>
        </Link>
      </div>

      <div className="flex flex-1 flex-col p-4 bg-[#fbf9f6]/40">
        <div className="flex items-center justify-between text-xs text-stone-500">
          <span className="capitalize">{product.subCategory}</span>
          <span className="inline-flex items-center gap-1 font-medium text-stone-700">
            <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
            {product.rating.toFixed(1)} ({product.numReviews})
          </span>
        </div>

        <Link
          href={`/products/${product._id}`}
          className="mt-1.5 font-bold text-stone-900 hover:text-rose-900 line-clamp-1"
        >
          {product.name}
        </Link>

        <p className="mt-1 text-xs text-stone-500 line-clamp-2">
          {product.description}
        </p>

        <div className="mt-auto flex items-center justify-between border-t border-stone-100 pt-3">
          <div>
            <span className="text-lg font-bold text-stone-900">
              ${product.price.toFixed(2)}
            </span>
            <span className="ml-2 text-[11px] font-medium text-stone-500">
              {product.stock > 0 ? `${product.stock} left` : "Sold out"}
            </span>
          </div>

          <Link
            href={`/products/${product._id}`}
            className="rounded-lg bg-stone-900 px-3 py-1.5 text-xs font-semibold text-white group-hover:bg-rose-900 transition"
          >
            View
          </Link>
        </div>
      </div>
    </article>
  );
}
