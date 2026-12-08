import { ReactNode, Suspense } from "react";
import { getFilterOptions } from "@/lib/services/product.service";
import { ProductFiltersSidebar } from "@/components/store/ProductFiltersSidebar";

export default async function ProductsLayout({ children }: { children: ReactNode }) {
  const { categories, brands } = await getFilterOptions();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
        <div className="lg:col-span-3">{children}</div>
        <aside className="lg:col-span-1 lg:sticky lg:top-32 lg:self-start">
          <Suspense
            fallback={
              <div className="h-96 animate-pulse rounded-2xl border border-stone-200 bg-stone-100" />
            }
          >
            <ProductFiltersSidebar categories={categories} brands={brands} />
          </Suspense>
        </aside>
      </div>
    </div>
  );
}
