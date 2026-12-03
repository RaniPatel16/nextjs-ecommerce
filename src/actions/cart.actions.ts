"use server";

import mongoose from "mongoose";
import { requireUser } from "@/lib/auth-helpers";
import { connectToDatabase } from "@/lib/mongodb";
import { Product } from "@/models/Product";
import { saveUserCart } from "@/lib/services/cart.service";
import { updateCartSchema, type CartItemInput } from "@/lib/validations/cart.schema";
import type { ActionResult, CartItemDTO, ProductDTO } from "@/types";

export async function syncCartAction(
  items: CartItemInput[],
  mode: "merge" | "replace" = "replace"
): Promise<ActionResult<CartItemDTO[]>> {
  try {
    const user = await requireUser();
    const parsed = updateCartSchema.safeParse({ items, mode });
    if (!parsed.success) {
      return {
        success: false,
        message: "Invalid cart items.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      };
    }

    const saved = await saveUserCart(user.id, parsed.data.items, parsed.data.mode);
    return {
      success: true,
      message: "Cart synced.",
      data: saved,
    };
  } catch {
    return {
      success: false,
      message: "You must be logged in to sync your cart.",
    };
  }
}

export async function getWishlistProductsAction(
  ids: string[]
): Promise<ProductDTO[]> {
  const validIds = ids.filter((id) => mongoose.isValidObjectId(id));
  if (validIds.length === 0) return [];

  await connectToDatabase();
  const docs = await Product.find({
    _id: { $in: validIds },
    isActive: true,
  }).lean();

  return docs.map((p) => ({
    _id: String(p._id),
    name: p.name,
    description: p.description,
    price: p.price,
    stock: p.stock,
    category: p.category,
    subCategory: p.subCategory,
    brand: p.brand,
    images: p.images ?? [],
    variants: p.variants ?? ["Standard"],
    rating: p.rating ?? 0,
    numReviews: p.numReviews ?? 0,
    isActive: Boolean(p.isActive),
  }));
}
