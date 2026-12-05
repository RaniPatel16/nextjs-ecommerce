"use server";

import { revalidatePath } from "next/cache";
import { AuthError, requireUser } from "@/lib/auth-helpers";
import {
  deleteReview,
  ReviewServiceError,
  upsertUserReview,
} from "@/lib/services/review.service";
import { reviewSchema } from "@/lib/validations/review.schema";
import type { ActionResult } from "@/types";

export async function saveReviewAction(
  _prev: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const raw = {
    productId: String(formData.get("productId") ?? ""),
    rating: formData.get("rating"),
    comment: String(formData.get("comment") ?? ""),
  };

  const parsed = reviewSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      message: "Please fix the review errors below.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    const user = await requireUser();
    await upsertUserReview({
      userId: user.id,
      productId: parsed.data.productId,
      rating: parsed.data.rating,
      comment: parsed.data.comment,
    });

    revalidatePath(`/products/${parsed.data.productId}`);
    revalidatePath("/products");

    return {
      success: true,
      message: "Your review has been saved.",
    };
  } catch (err) {
    if (err instanceof AuthError || err instanceof ReviewServiceError) {
      return { success: false, message: err.message };
    }
    return {
      success: false,
      message: "Unable to save review right now.",
    };
  }
}

export async function deleteReviewAction(
  reviewId: string
): Promise<ActionResult> {
  try {
    const user = await requireUser();
    const productId = await deleteReview(reviewId, user.id, user.role);

    revalidatePath(`/products/${productId}`);
    revalidatePath("/products");
    revalidatePath("/admin/reviews");

    return { success: true, message: "Review deleted." };
  } catch (err) {
    if (err instanceof AuthError || err instanceof ReviewServiceError) {
      return { success: false, message: err.message };
    }
    return { success: false, message: "Unable to delete review." };
  }
}
