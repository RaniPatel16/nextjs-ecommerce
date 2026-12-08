"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { AuthError, requireAdmin } from "@/lib/auth-helpers";
import {
  createProduct,
  deleteOrArchiveProduct,
  updateProduct,
} from "@/lib/services/product.service";
import { productSchema, type ProductInput } from "@/lib/validations/product.schema";
import type { ActionResult } from "@/types";

function revalidateStorefrontProductPaths(productId?: string) {
  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath("/categories");
  revalidatePath("/admin");
  revalidatePath("/admin/products");
  if (productId) {
    revalidatePath(`/products/${productId}`);
  }
}

export async function createProductAction(
  input: ProductInput
): Promise<ActionResult> {
  const parsed = productSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      message: "Please fix the product form errors.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    await requireAdmin();
    const created = await createProduct(parsed.data);
    revalidateStorefrontProductPaths(created._id);
  } catch (err) {
    if (err instanceof AuthError) {
      return { success: false, message: err.message };
    }
    return { success: false, message: "Unable to create product." };
  }

  redirect("/admin/products");
}

export async function updateProductAction(
  productId: string,
  input: ProductInput
): Promise<ActionResult> {
  const parsed = productSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      message: "Please fix the product form errors.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    await requireAdmin();
    const updated = await updateProduct(productId, parsed.data);
    if (!updated) {
      return { success: false, message: "Product not found." };
    }
    revalidateStorefrontProductPaths(productId);
  } catch (err) {
    if (err instanceof AuthError) {
      return { success: false, message: err.message };
    }
    return { success: false, message: "Unable to update product." };
  }

  redirect("/admin/products");
}

export async function deleteProductAction(
  productId: string
): Promise<ActionResult> {
  try {
    await requireAdmin();
    const res = await deleteOrArchiveProduct(productId);
    if (!res.found) {
      return { success: false, message: "Product not found." };
    }
    revalidateStorefrontProductPaths(productId);
    return {
      success: true,
      message: res.softDeleted
        ? "Product has existing orders, so it was archived (hidden from storefront)."
        : "Product permanently deleted.",
    };
  } catch (err) {
    if (err instanceof AuthError) {
      return { success: false, message: err.message };
    }
    return { success: false, message: "Unable to delete product." };
  }
}
