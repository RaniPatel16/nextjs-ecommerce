"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

interface CategoryOption {
  name: string;
  subCategories: string[];
}

export function ProductFiltersSidebar({
  categories,
  brands,
}: {
  categories: CategoryOption[];
  brands: string[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentCategory = searchParams.get("category") ?? "";
  const currentSubCategory = searchParams.get("subCategory") ?? "";
  const currentBrand = searchParams.get("brand") ?? "";
  const currentSort = searchParams.get("sort") ?? "newest";

  const [search, setSearch] = useState(searchParams.get("search") ?? "");
  const [minPrice, setMinPrice] = useState(searchParams.get("minPrice") ?? "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") ?? "");

  function applyParam(updates: Record<string, string | null>) {
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, val] of Object.entries(updates)) {
      if (val && val.trim()) {
        params.set(key, val.trim());
      } else {
        params.delete(key);
      }
    }
    params.delete("page");
    const qs = params.toString();
    router.push(qs ? `/products?${qs}` : "/products");
  }

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    applyParam({ search, minPrice, maxPrice });
  }

  function handleClear() {
    setSearch("");
    setMinPrice("");
    setMaxPrice("");
    router.push("/products");
  }

  return (
    <div className="space-y-6 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-bold uppercase tracking-wider text-stone-900">
          Refine Catalog
        </h2>
        <button
          type="button"
          onClick={handleClear}
          className="text-xs font-semibold text-orange-600 hover:underline"
        >
          Reset All
        </button>
      </div>

      <form onSubmit={handleSearchSubmit} className="space-y-3">
        <div>
          <label htmlFor="filter-search" className="block text-xs font-medium text-stone-700">
            Search
          </label>
          <input
            id="filter-search"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Keyword or brand..."
            className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-1.5 text-sm focus:border-teal-700 focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label htmlFor="filter-min" className="block text-xs font-medium text-stone-700">
              Min ($)
            </label>
            <input
              id="filter-min"
              type="number"
              min="0"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              className="mt-1 w-full rounded-xl border border-stone-300 px-2.5 py-1.5 text-sm"
            />
          </div>
          <div>
            <label htmlFor="filter-max" className="block text-xs font-medium text-stone-700">
              Max ($)
            </label>
            <input
              id="filter-max"
              type="number"
              min="0"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="mt-1 w-full rounded-xl border border-stone-300 px-2.5 py-1.5 text-sm"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full rounded-full bg-teal-700 px-3 py-2 text-xs font-semibold text-white hover:bg-teal-800 transition"
        >
          Apply Search &amp; Price
        </button>
      </form>

      <div>
        <label htmlFor="filter-sort" className="block text-xs font-semibold text-stone-700">
          Sort By
        </label>
        <select
          id="filter-sort"
          value={currentSort}
          onChange={(e) => applyParam({ sort: e.target.value })}
          className="mt-1 w-full rounded-xl border border-stone-300 px-2.5 py-1.5 text-sm"
        >
          <option value="newest">Newest</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
        </select>
      </div>

      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-700">
          Categories
        </h3>
        <div className="mt-2 space-y-2">
          {categories.map((cat) => (
            <div key={cat.name} className="space-y-1">
              <button
                type="button"
                onClick={() =>
                  applyParam({
                    category: currentCategory === cat.name ? null : cat.name,
                    subCategory: null,
                  })
                }
                className={`block w-full text-left text-sm capitalize px-2.5 py-1 rounded-lg ${
                  currentCategory === cat.name && !currentSubCategory
                    ? "bg-teal-50 font-semibold text-teal-800"
                    : "text-stone-700 hover:bg-stone-50"
                }`}
              >
                {cat.name}
              </button>
              <div className="pl-3 space-y-0.5">
                {cat.subCategories.map((sub) => (
                  <button
                    key={sub}
                    type="button"
                    onClick={() =>
                      applyParam({
                        category: cat.name,
                        subCategory: currentSubCategory === sub ? null : sub,
                      })
                    }
                    className={`block w-full text-left text-xs capitalize px-2.5 py-1 rounded-lg ${
                      currentCategory === cat.name && currentSubCategory === sub
                        ? "bg-teal-50 font-semibold text-teal-800"
                        : "text-stone-500 hover:bg-stone-50"
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {brands.length > 0 && (
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-700">
            Brands
          </h3>
          <div className="mt-2 space-y-1">
            {brands.map((brand) => (
              <button
                key={brand}
                type="button"
                onClick={() =>
                  applyParam({ brand: currentBrand === brand ? null : brand })
                }
                className={`block w-full text-left text-sm px-2.5 py-1 rounded-lg ${
                  currentBrand === brand
                    ? "bg-teal-50 font-semibold text-teal-800"
                    : "text-stone-600 hover:bg-stone-50"
                }`}
              >
                {brand}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
