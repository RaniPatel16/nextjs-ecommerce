import Link from "next/link";
import { getProducts } from "@/lib/services/product.service";
import { ProductCard } from "@/components/store/ProductCard";

export const revalidate = 60;

export default async function StoreOptionalCatchAllPage({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug = [] } = await params;
  const category = slug[0];
  const subCategory = slug[1];

  const { products } = await getProducts({
    category,
    subCategory,
    limit: 24,
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-6">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#696B79]">
        <Link href="/" className="hover:text-[#282C3F]">
          Home
        </Link>
        <span>/</span>
        <Link href="/store" className="hover:text-[#282C3F]">
          Store
        </Link>
        {slug.map((seg, idx) => (
          <span key={idx} className="capitalize font-semibold text-[#282C3F]">
            / {seg}
          </span>
        ))}
      </nav>

      <h1 className="text-2xl font-extrabold uppercase tracking-tight text-[#282C3F]">
        {slug.length > 0 ? `VELMORA Store — ${slug.join(" / ")}` : "VELMORA Storefront"}
      </h1>

      {products.length === 0 ? (
        <div className="rounded-sm border border-dashed border-[#EAEAEC] bg-[#F5F5F6] p-10 text-center">
          <p className="text-sm text-[#696B79]">
            No products matched this store path.
          </p>
          <Link
            href="/products"
            className="mt-4 inline-block rounded-sm bg-[#FF3F6C] px-5 py-2.5 text-xs font-bold uppercase text-white"
          >
            Browse All Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
