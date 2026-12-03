import { z } from "zod";

export const cartItemInputSchema = z.object({
  productId: z.string().min(1, "Product ID is required"),
  variant: z.string().min(1).default("Standard"),
  quantity: z.coerce.number().int().min(1, "Quantity must be at least 1"),
});

export const updateCartSchema = z.object({
  mode: z.enum(["merge", "replace"]).optional().default("replace"),
  items: z.array(cartItemInputSchema),
});

export type CartItemInput = z.infer<typeof cartItemInputSchema>;
export type UpdateCartInput = z.infer<typeof updateCartSchema>;
