import { ReactNode, Suspense } from "react";
import { getFilterOptions } from "@/lib/services/product.service";
import { ProductFiltersSidebar } from "@/components/store/ProductFiltersSidebar";

export default async function ProductsLayout({ children }: { children: ReactNode }) {
  const { categories, brands } = await getFilterOptions();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
        <aside className="lg:col-span-1">
          <Suspense
            fallback={
              <div className="h-96 animate-pulse rounded-xl border border-gray-200 bg-gray-100" />
            }
          >
            <ProductFiltersSidebar categories={categories} brands={brands} />
          </Suspense>
        </aside>
        <div className="lg:col-span-3">{children}</div>
      </div>
    </div>
  );
}
