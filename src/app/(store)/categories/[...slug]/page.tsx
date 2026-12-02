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
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-6">
      <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500">
        <Link href="/categories" className="hover:underline">
          Categories
        </Link>
        <span>/</span>
        <Link href={`/categories/${category}`} className="capitalize hover:underline">
          {category}
        </Link>
        {subCategory && (
          <>
            <span>/</span>
            <span className="capitalize font-semibold text-gray-900">
              {subCategory}
            </span>
          </>
        )}
      </div>

      <h1 className="text-3xl font-bold capitalize text-gray-900">
        {subCategory ? `${category} — ${subCategory}` : category}
      </h1>

      {products.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 p-10 text-center">
          <p className="text-sm text-gray-600">
            No products found in this category.
          </p>
          <Link
            href="/products"
            className="mt-4 inline-block rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white"
          >
            View All Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
