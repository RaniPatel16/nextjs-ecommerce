import mongoose from "mongoose";
import { connectToDatabase } from "@/lib/mongodb";
import { Cart } from "@/models/Cart";
import { Product } from "@/models/Product";
import type { CartItemDTO } from "@/types";
import type { CartItemInput } from "@/lib/validations/cart.schema";

async function validateAndNormalizeItems(
  rawItems: CartItemInput[]
): Promise<CartItemDTO[]> {
  if (rawItems.length === 0) return [];

  const validIds = rawItems
    .map((i) => i.productId)
    .filter((id) => mongoose.isValidObjectId(id));

  if (validIds.length === 0) return [];

  const products = await Product.find({
    _id: { $in: validIds },
    isActive: true,
    stock: { $gt: 0 },
  }).lean();

  const productMap = new Map(products.map((p) => [String(p._id), p]));
  const merged = new Map<string, CartItemDTO>();

  for (const item of rawItems) {
    const product = productMap.get(item.productId);
    if (!product) continue;

    const variant = item.variant || product.variants?.[0] || "Standard";
    const key = `${item.productId}::${variant}`;
    const existing = merged.get(key);
    const totalQty = Math.min(
      product.stock,
      Math.max(1, (existing?.quantity ?? 0) + item.quantity)
    );

    merged.set(key, {
      productId: String(product._id),
      name: product.name,
      price: product.price,
      image: product.images?.[0] || "/images/products/apex-phone-15-pro.jpg",
      variant,
      quantity: totalQty,
      stock: product.stock,
    });
  }

  return Array.from(merged.values());
}

export async function getUserCart(userId: string): Promise<CartItemDTO[]> {
  await connectToDatabase();
  const cartDoc = await Cart.findOne({ user: userId }).lean();
  if (!cartDoc || !cartDoc.items?.length) return [];

  const rawItems: CartItemInput[] = cartDoc.items.map(
    (item: { product: unknown; variant?: string; quantity: number }) => ({
      productId: String(item.product),
      variant: item.variant || "Standard",
      quantity: item.quantity,
    })
  );

  return validateAndNormalizeItems(rawItems);
}

export async function saveUserCart(
  userId: string,
  items: CartItemInput[],
  mode: "merge" | "replace" = "replace"
): Promise<CartItemDTO[]> {
  await connectToDatabase();

  let combinedRaw: CartItemInput[] = items;

  if (mode === "merge") {
    const existingCart = await Cart.findOne({ user: userId }).lean();
    const dbItems: CartItemInput[] = (existingCart?.items ?? []).map(
      (item: { product: unknown; variant?: string; quantity: number }) => ({
        productId: String(item.product),
        variant: item.variant || "Standard",
        quantity: item.quantity,
      })
    );
    combinedRaw = [...dbItems, ...items];
  }

  const normalized = await validateAndNormalizeItems(combinedRaw);

  await Cart.findOneAndUpdate(
    { user: userId },
    {
      $set: {
        user: userId,
        items: normalized.map((i) => ({
          product: i.productId,
          variant: i.variant,
          quantity: i.quantity,
        })),
      },
    },
    { upsert: true, new: true }
  );

  return normalized;
}
