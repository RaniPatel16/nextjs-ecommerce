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
    <div className="space-y-6 rounded-sm border border-[#EAEAEC] bg-white p-5">
      <div className="flex items-center justify-between border-b border-[#EAEAEC] pb-3">
        <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#282C3F]">
          Filters
        </h2>
        <button
          type="button"
          onClick={handleClear}
          className="text-[11px] font-bold uppercase text-[#FF3F6C] hover:underline"
        >
          Clear All
        </button>
      </div>

      <form onSubmit={handleSearchSubmit} className="space-y-3">
        <div>
          <label htmlFor="filter-search" className="block text-[11px] font-bold uppercase text-[#282C3F]">
            Search
          </label>
          <input
            id="filter-search"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Keyword or brand..."
            className="mt-1 w-full rounded-sm border border-[#EAEAEC] bg-[#F5F5F6] px-3 py-1.5 text-xs text-[#282C3F] focus:border-[#282C3F] focus:bg-white focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label htmlFor="filter-min" className="block text-[11px] font-bold uppercase text-[#282C3F]">
              Min ($)
            </label>
            <input
              id="filter-min"
              type="number"
              min="0"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              className="mt-1 w-full rounded-sm border border-[#EAEAEC] bg-[#F5F5F6] px-2.5 py-1.5 text-xs"
            />
          </div>
          <div>
            <label htmlFor="filter-max" className="block text-[11px] font-bold uppercase text-[#282C3F]">
              Max ($)
            </label>
            <input
              id="filter-max"
              type="number"
              min="0"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="mt-1 w-full rounded-sm border border-[#EAEAEC] bg-[#F5F5F6] px-2.5 py-1.5 text-xs"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full rounded-sm bg-[#282C3F] px-3 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#FF3F6C] transition"
        >
          Apply Filters
        </button>
      </form>

      <div className="border-t border-[#EAEAEC] pt-4">
        <label htmlFor="filter-sort" className="block text-[11px] font-bold uppercase text-[#282C3F]">
          Sort By
        </label>
        <select
          id="filter-sort"
          value={currentSort}
          onChange={(e) => applyParam({ sort: e.target.value })}
          className="mt-1.5 w-full rounded-sm border border-[#EAEAEC] bg-white px-2.5 py-2 text-xs text-[#282C3F]"
        >
          <option value="newest">What&apos;s New</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="rating">Customer Rating</option>
        </select>
      </div>

      <div className="border-t border-[#EAEAEC] pt-4">
        <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#282C3F]">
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
                className={`block w-full text-left text-xs capitalize px-2 py-1 rounded-sm ${
                  currentCategory === cat.name && !currentSubCategory
                    ? "bg-[#F5F5F6] font-bold text-[#FF3F6C]"
                    : "text-[#282C3F] hover:bg-[#F5F5F6]"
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
                    className={`block w-full text-left text-xs capitalize px-2 py-1 rounded-sm ${
                      currentCategory === cat.name && currentSubCategory === sub
                        ? "bg-[#F5F5F6] font-bold text-[#FF3F6C]"
                        : "text-[#696B79] hover:bg-[#F5F5F6]"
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
        <div className="border-t border-[#EAEAEC] pt-4">
          <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#282C3F]">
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
                className={`block w-full text-left text-xs px-2 py-1 rounded-sm ${
                  currentBrand === brand
                    ? "bg-[#F5F5F6] font-bold text-[#FF3F6C]"
                    : "text-[#696B79] hover:bg-[#F5F5F6]"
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
