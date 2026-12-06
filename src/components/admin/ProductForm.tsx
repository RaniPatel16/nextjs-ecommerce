"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import type { ActionResult, ProductDTO } from "@/types";
import type { ProductInput } from "@/lib/validations/product.schema";

const productFormSchema = z.object({
  name: z.string().trim().min(2, "Product name must be at least 2 characters").max(120),
  description: z
    .string()
    .trim()
    .min(10, "Description must be at least 10 characters")
    .max(2000),
  price: z.coerce.number().positive("Price must be greater than 0"),
  stock: z.coerce
    .number()
    .int("Stock must be a whole number")
    .min(0, "Stock cannot be negative"),
  category: z.string().trim().min(2, "Category is required"),
  subCategory: z.string().trim().min(2, "Subcategory is required"),
  brand: z.string().trim().min(2, "Brand is required"),
  imagesText: z.string().trim().min(1, "At least one image URL is required"),
  variantsText: z.string().trim().min(1, "At least one variant is required"),
  isActive: z.boolean(),
});

type ProductFormValues = z.infer<typeof productFormSchema>;

export function ProductForm({
  initialProduct,
  action,
  submitLabel,
}: {
  initialProduct?: ProductDTO;
  action: (input: ProductInput) => Promise<ActionResult>;
  submitLabel: string;
}) {
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(productFormSchema),
    defaultValues: {
      name: initialProduct?.name ?? "",
      description: initialProduct?.description ?? "",
      price: initialProduct?.price ?? 0,
      stock: initialProduct?.stock ?? 0,
      category: initialProduct?.category ?? "",
      subCategory: initialProduct?.subCategory ?? "",
      brand: initialProduct?.brand ?? "",
      imagesText:
        initialProduct?.images?.join(", ") || "/images/products/mobile.svg",
      variantsText: initialProduct?.variants?.join(", ") || "Standard",
      isActive: initialProduct?.isActive ?? true,
    },
  });

  async function onSubmit(values: ProductFormValues) {
    setServerError("");

    const images = values.imagesText
      .split(/[\n,]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    const variants = values.variantsText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const payload: ProductInput = {
      name: values.name,
      description: values.description,
      price: values.price,
      stock: values.stock,
      category: values.category.toLowerCase(),
      subCategory: values.subCategory.toLowerCase(),
      brand: values.brand,
      images,
      variants,
      isActive: values.isActive,
    };

    const res = await action(payload);
    if (res && !res.success) {
      setServerError(res.message);
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="max-w-2xl rounded-xl border border-slate-200 bg-white p-6 space-y-5"
    >
      {serverError && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {serverError}
        </div>
      )}

      <div>
        <label htmlFor="prod-name" className="block text-sm font-medium text-slate-700">
          Product Name
        </label>
        <input
          id="prod-name"
          {...register("name")}
          aria-describedby={errors.name ? "err-prod-name" : undefined}
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        {errors.name && (
          <p id="err-prod-name" role="alert" className="mt-1 text-xs text-red-600">
            {errors.name.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="prod-desc" className="block text-sm font-medium text-slate-700">
          Description
        </label>
        <textarea
          id="prod-desc"
          rows={3}
          {...register("description")}
          aria-describedby={errors.description ? "err-prod-desc" : undefined}
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        {errors.description && (
          <p id="err-prod-desc" role="alert" className="mt-1 text-xs text-red-600">
            {errors.description.message}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="prod-price" className="block text-sm font-medium text-slate-700">
            Price ($)
          </label>
          <input
            id="prod-price"
            type="number"
            step="0.01"
            {...register("price")}
            aria-describedby={errors.price ? "err-prod-price" : undefined}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          {errors.price && (
            <p id="err-prod-price" role="alert" className="mt-1 text-xs text-red-600">
              {errors.price.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="prod-stock" className="block text-sm font-medium text-slate-700">
            Stock
          </label>
          <input
            id="prod-stock"
            type="number"
            {...register("stock")}
            aria-describedby={errors.stock ? "err-prod-stock" : undefined}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          {errors.stock && (
            <p id="err-prod-stock" role="alert" className="mt-1 text-xs text-red-600">
              {errors.stock.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="prod-cat" className="block text-sm font-medium text-slate-700">
            Category
          </label>
          <input
            id="prod-cat"
            {...register("category")}
            placeholder="electronics"
            aria-describedby={errors.category ? "err-prod-cat" : undefined}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          {errors.category && (
            <p id="err-prod-cat" role="alert" className="mt-1 text-xs text-red-600">
              {errors.category.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="prod-subcat" className="block text-sm font-medium text-slate-700">
            Subcategory
          </label>
          <input
            id="prod-subcat"
            {...register("subCategory")}
            placeholder="mobile"
            aria-describedby={errors.subCategory ? "err-prod-sub" : undefined}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          {errors.subCategory && (
            <p id="err-prod-sub" role="alert" className="mt-1 text-xs text-red-600">
              {errors.subCategory.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="prod-brand" className="block text-sm font-medium text-slate-700">
            Brand
          </label>
          <input
            id="prod-brand"
            {...register("brand")}
            placeholder="Apex"
            aria-describedby={errors.brand ? "err-prod-brand" : undefined}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          {errors.brand && (
            <p id="err-prod-brand" role="alert" className="mt-1 text-xs text-red-600">
              {errors.brand.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="prod-images" className="block text-sm font-medium text-slate-700">
          Image URLs (comma-separated)
        </label>
        <input
          id="prod-images"
          {...register("imagesText")}
          aria-describedby={errors.imagesText ? "err-prod-img" : undefined}
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        {errors.imagesText && (
          <p id="err-prod-img" role="alert" className="mt-1 text-xs text-red-600">
            {errors.imagesText.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="prod-variants" className="block text-sm font-medium text-slate-700">
          Variants (comma-separated)
        </label>
        <input
          id="prod-variants"
          {...register("variantsText")}
          aria-describedby={errors.variantsText ? "err-prod-var" : undefined}
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        {errors.variantsText && (
          <p id="err-prod-var" role="alert" className="mt-1 text-xs text-red-600">
            {errors.variantsText.message}
          </p>
        )}
      </div>

      <div className="flex items-center gap-2">
        <input
          id="prod-active"
          type="checkbox"
          {...register("isActive")}
          className="h-4 w-4 rounded border-slate-300"
        />
        <label htmlFor="prod-active" className="text-sm font-medium text-slate-700">
          Active (visible on storefront)
        </label>
      </div>

      <div className="flex items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60"
        >
          {isSubmitting ? "Saving..." : submitLabel}
        </button>
        <Link
          href="/admin/products"
          className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
