import { z } from "zod";

export const checkoutAddressSchema = z.object({
  fullName: z.string().trim().min(2, "Full name must be at least 2 characters").max(80),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone number")
    .max(15, "Phone number is too long"),
  addressLine: z
    .string()
    .trim()
    .min(5, "Address line must be at least 5 characters")
    .max(200),
  city: z.string().trim().min(2, "City is required").max(60),
  state: z.string().trim().min(2, "State is required").max(60),
  pincode: z
    .string()
    .trim()
    .min(4, "Pincode / ZIP must be at least 4 characters")
    .max(12),
});

export const orderStatusUpdateSchema = z.object({
  orderId: z.string().min(1, "Order ID is required"),
  nextStatus: z.enum([
    "PENDING",
    "CONFIRMED",
    "SHIPPED",
    "DELIVERED",
    "CANCELLED",
    "REJECTED",
    "RETURN_REQUESTED",
    "RETURNED",
    "RETURN_REJECTED",
  ]),
  note: z.string().trim().max(300).optional(),
});

export type CheckoutAddressInput = z.infer<typeof checkoutAddressSchema>;
export type OrderStatusUpdateInput = z.infer<typeof orderStatusUpdateSchema>;
