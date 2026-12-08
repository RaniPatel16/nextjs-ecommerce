import { z } from "zod";

export const productSchema = z.object({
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
  category: z.string().trim().min(2, "Category is required").toLowerCase(),
  subCategory: z.string().trim().min(2, "Subcategory is required").toLowerCase(),
  brand: z.string().trim().min(2, "Brand is required"),
  images: z
    .array(z.string().trim().min(1, "Image URL cannot be empty"))
    .min(1, "At least one product image URL is required"),
  variants: z
    .array(z.string().trim().min(1))
    .min(1, "At least one variant is required"),
  isActive: z.boolean().optional().default(true),
});

export const productFormSchema = z.object({
  name: productSchema.shape.name,
  description: productSchema.shape.description,
  price: productSchema.shape.price,
  stock: productSchema.shape.stock,
  category: z.string().trim().min(2, "Category is required"),
  subCategory: z.string().trim().min(2, "Subcategory is required"),
  brand: productSchema.shape.brand,
  imagesText: z.string().trim().min(1, "At least one image URL is required"),
  variantsText: z.string().trim().min(1, "At least one variant is required"),
  isActive: z.boolean(),
});

export type ProductInput = z.infer<typeof productSchema>;
export type ProductFormValues = z.infer<typeof productFormSchema>;
