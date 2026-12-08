import Link from "next/link";
import Image from "next/image";
import { getFilterOptions } from "@/lib/services/product.service";

export const revalidate = 60;

const CATEGORY_COVERS: Record<string, string> = {
  electronics: "/images/products/pulse-anc-headphones.jpg",
  fashion: "/images/products/cotton-oxford-shirt.jpg",
  home: "/images/products/espresso-kettle.jpg",
};

export default async function CategoriesPage() {
  const { categories } = await getFilterOptions();

  return (
    <div className="space-y-10">
      <section className="bg-[#20242F] px-4 py-12 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-2">
          <nav aria-label="Breadcrumb" className="text-xs text-gray-400">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span className="mx-1.5">/</span>
            <span className="text-white">Collections</span>
          </nav>
          <h1 className="text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">
            Browse VELMORA Collections
          </h1>
          <p className="text-sm text-gray-300">
            Explore curated departments and subcategories.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        {categories.length === 0 ? (
          <p className="text-sm text-[#696B79]">
            No categories available yet. Seed the database to populate products.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => (
              <div
                key={cat.name}
                className="overflow-hidden rounded-sm border border-[#EAEAEC] bg-white"
              >
                <Link
                  href={`/categories/${cat.name}`}
                  className="block bg-[#F5F5F6] p-6"
                >
                  <div className="relative h-44 w-full">
                    <Image
                      src={
                        CATEGORY_COVERS[cat.name] ||
                        "/images/products/apex-phone-15-pro.jpg"
                      }
                      alt={cat.name}
                      fill
                      sizes="360px"
                      className="object-contain hover:scale-105 transition-transform"
                    />
                  </div>
                </Link>
                <div className="p-5 space-y-3">
                  <Link
                    href={`/categories/${cat.name}`}
                    className="text-lg font-extrabold uppercase tracking-wide text-[#282C3F] hover:text-[#FF3F6C]"
                  >
                    {cat.name}
                  </Link>
                  <div className="flex flex-wrap gap-2">
                    {cat.subCategories.map((sub) => (
                      <Link
                        key={sub}
                        href={`/categories/${cat.name}/${sub}`}
                        className="rounded-sm border border-[#EAEAEC] bg-[#F5F5F6] px-3 py-1 text-xs font-bold capitalize text-[#282C3F] hover:border-[#FF3F6C] hover:text-[#FF3F6C]"
                      >
                        {sub}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
