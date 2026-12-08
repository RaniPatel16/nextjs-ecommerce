import Link from "next/link";
import { getProducts } from "@/lib/services/product.service";
import { ProductCard } from "@/components/store/ProductCard";

export const revalidate = 60;

interface ProductsPageProps {
  searchParams: Promise<{
    search?: string;
    category?: string;
    subCategory?: string;
    brand?: string;
    minPrice?: string;
    maxPrice?: string;
    sort?: string;
    page?: string;
  }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page) || 1);

  const result = await getProducts({
    search: params.search,
    category: params.category,
    subCategory: params.subCategory,
    brand: params.brand,
    minPrice: params.minPrice ? Number(params.minPrice) : undefined,
    maxPrice: params.maxPrice ? Number(params.maxPrice) : undefined,
    sort: params.sort,
    page,
    limit: 12,
  });

  function buildPageHref(targetPage: number) {
    const qs = new URLSearchParams();
    if (params.search) qs.set("search", params.search);
    if (params.category) qs.set("category", params.category);
    if (params.subCategory) qs.set("subCategory", params.subCategory);
    if (params.brand) qs.set("brand", params.brand);
    if (params.minPrice) qs.set("minPrice", params.minPrice);
    if (params.maxPrice) qs.set("maxPrice", params.maxPrice);
    if (params.sort) qs.set("sort", params.sort);
    qs.set("page", String(targetPage));
    return `/products?${qs.toString()}`;
  }

  return (
    <div className="space-y-6">
      <nav aria-label="Breadcrumb" className="text-xs text-[#696B79]">
        <Link href="/" className="hover:text-[#282C3F]">
          Home
        </Link>
        <span className="mx-1.5">/</span>
        <span className="font-semibold text-[#282C3F]">Discover Your Style</span>
      </nav>

      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#EAEAEC] pb-4">
        <div>
          <h1 className="text-2xl font-extrabold uppercase tracking-tight text-[#282C3F]">
            Discover Your Style
          </h1>
          <p className="mt-0.5 text-xs text-[#696B79]">
            Showing {result.products.length} of {result.total} items
          </p>
        </div>
      </div>

      {result.products.length === 0 ? (
        <div className="rounded-sm border border-dashed border-[#EAEAEC] bg-[#F5F5F6] p-12 text-center">
          <p className="text-sm font-medium text-[#282C3F]">
            No products match your selected filters.
          </p>
          <Link
            href="/products"
            className="mt-4 inline-block rounded-sm bg-[#FF3F6C] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#e6335e]"
          >
            Clear Filters
          </Link>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {result.products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>

          {result.totalPages > 1 && (
            <div className="flex items-center justify-center gap-3 pt-4">
              {page > 1 && (
                <Link
                  href={buildPageHref(page - 1)}
                  className="rounded-sm border border-[#EAEAEC] px-4 py-2 text-xs font-bold uppercase text-[#282C3F] hover:border-[#282C3F]"
                >
                  Previous
                </Link>
              )}
              <span className="px-3 text-xs font-semibold text-[#696B79]">
                Page {result.page} of {result.totalPages}
              </span>
              {page < result.totalPages && (
                <Link
                  href={buildPageHref(page + 1)}
                  className="rounded-sm border border-[#EAEAEC] px-4 py-2 text-xs font-bold uppercase text-[#282C3F] hover:border-[#282C3F]"
                >
                  Next
                </Link>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
