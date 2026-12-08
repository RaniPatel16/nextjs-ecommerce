import Link from "next/link";
import Image from "next/image";
import { Star } from "lucide-react";
import type { ProductDTO } from "@/types";
import { WishlistButton } from "./WishlistButton";

export function ProductCard({ product }: { product: ProductDTO }) {
  const imageSrc = product.images[0] || "/images/products/apex-phone-15-pro.jpg";

  return (
    <article className="group flex flex-col border border-[#EAEAEC] bg-white rounded-sm hover:shadow-[0_6px_20px_rgba(40,44,63,0.08)] transition-shadow">
      <div className="relative bg-[#F5F5F6] aspect-[4/5] w-full overflow-hidden">
        <div className="absolute right-2.5 top-2.5 z-10">
          <WishlistButton productId={product._id} />
        </div>

        <Link href={`/products/${product._id}`} className="block h-full w-full p-4">
          <div className="relative h-full w-full">
            <Image
              src={imageSrc}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-contain group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        </Link>

        <div className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-sm bg-white/95 px-2 py-0.5 text-[11px] font-bold text-[#282C3F] shadow-sm">
          <span>{product.rating.toFixed(1)}</span>
          <Star className="h-3 w-3 fill-[#FF3F6C] text-[#FF3F6C]" />
          <span className="text-[#EAEAEC]">|</span>
          <span className="font-medium text-[#696B79]">{product.numReviews}</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-3.5">
        <p className="text-xs font-bold uppercase tracking-wide text-[#282C3F] truncate">
          {product.brand}
        </p>

        <Link
          href={`/products/${product._id}`}
          className="mt-0.5 text-xs text-[#696B79] hover:text-[#282C3F] line-clamp-1"
        >
          {product.name}
        </Link>

        <div className="mt-auto flex items-center justify-between pt-2.5">
          <span className="text-sm font-bold text-[#282C3F]">
            ${product.price.toFixed(2)}
          </span>
          {product.stock > 0 ? (
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#B78B55]">
              In Stock
            </span>
          ) : (
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF3F6C]">
              Sold Out
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
