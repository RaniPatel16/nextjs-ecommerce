import Link from "next/link";
import { getProducts } from "@/lib/services/product.service";
import { ProductCard } from "@/components/store/ProductCard";

export const revalidate = 60;

export default async function CategorySlugPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const category = slug[0];
  const subCategory = slug[1];

  const { products } = await getProducts({
    category,
    subCategory,
    limit: 24,
  });

  return (
    <div className="space-y-8">
      <section className="bg-[#20242F] px-4 py-10 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-2">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-gray-400">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span>/</span>
            <Link href="/categories" className="hover:text-white">
              Categories
            </Link>
            <span>/</span>
            <Link href={`/categories/${category}`} className="capitalize hover:text-white">
              {category}
            </Link>
            {subCategory && (
              <>
                <span>/</span>
                <span className="capitalize font-semibold text-white">
                  {subCategory}
                </span>
              </>
            )}
          </nav>

          <h1 className="text-3xl font-extrabold uppercase tracking-tight">
            {subCategory ? `${category} — ${subCategory}` : category}
          </h1>
          <p className="text-xs text-gray-300">
            {products.length} curated item{products.length === 1 ? "" : "s"} in VELMORA
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        {products.length === 0 ? (
          <div className="rounded-sm border border-dashed border-[#EAEAEC] bg-[#F5F5F6] p-10 text-center">
            <p className="text-sm text-[#696B79]">
              No products found in this category.
            </p>
            <Link
              href="/products"
              className="mt-4 inline-block rounded-sm bg-[#FF3F6C] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
            >
              View All Products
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
    </div>
  );
}
