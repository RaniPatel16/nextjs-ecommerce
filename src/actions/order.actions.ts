"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { AuthError, requireUser } from "@/lib/auth-helpers";
import {
  OrderServiceError,
  placeOrderFromUserCart,
  transitionOrderStatus,
} from "@/lib/services/order.service";
import {
  checkoutAddressSchema,
  orderStatusUpdateSchema,
  type CheckoutAddressInput,
} from "@/lib/validations/order.schema";
import type { ActionResult, OrderStatus } from "@/types";

export async function placeOrderAction(
  input: CheckoutAddressInput
): Promise<ActionResult> {
  const parsed = checkoutAddressSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      message: "Please fix the shipping address errors.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  let createdOrderId = "";

  try {
    const user = await requireUser();
    if (user.role !== "USER") {
      return {
        success: false,
        message:
          "Only customer (USER) accounts can place orders. Admin and Manager accounts cannot checkout.",
      };
    }

    const order = await placeOrderFromUserCart(user.id, parsed.data);
    createdOrderId = order._id;

    revalidatePath("/orders");
    revalidatePath("/admin");
    revalidatePath("/admin/orders");
    revalidatePath("/products");
  } catch (err) {
    if (err instanceof AuthError || err instanceof OrderServiceError) {
      return { success: false, message: err.message };
    }
    return {
      success: false,
      message: "Unable to place your order right now. Please try again.",
    };
  }

  redirect(`/orders/${createdOrderId}/success`);
}

export async function updateOrderStatusAction(params: {
  orderId: string;
  nextStatus: OrderStatus;
  note?: string;
}): Promise<ActionResult> {
  const parsed = orderStatusUpdateSchema.safeParse(params);
  if (!parsed.success) {
    return {
      success: false,
      message: "Invalid status update input.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    const user = await requireUser();
    await transitionOrderStatus({
      orderId: parsed.data.orderId,
      nextStatus: parsed.data.nextStatus,
      actorId: user.id,
      actorRole: user.role,
      note: parsed.data.note,
    });

    revalidatePath("/orders");
    revalidatePath(`/orders/${parsed.data.orderId}`);
    revalidatePath("/admin");
    revalidatePath("/admin/orders");
    revalidatePath(`/admin/orders/${parsed.data.orderId}`);
    revalidatePath("/products");

    return {
      success: true,
      message: `Order updated to ${parsed.data.nextStatus}.`,
    };
  } catch (err) {
    if (err instanceof AuthError || err instanceof OrderServiceError) {
      return { success: false, message: err.message };
    }
    return {
      success: false,
      message: "Unable to update order status.",
    };
  }
}
