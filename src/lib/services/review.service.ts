import mongoose from "mongoose";
import { connectToDatabase } from "@/lib/mongodb";
import { Order } from "@/models/Order";
import { Product } from "@/models/Product";
import { Review } from "@/models/Review";
import type { ReviewDTO, UserRole } from "@/types";

export class ReviewServiceError extends Error {
  status: number;
  constructor(message: string, status = 400) {
    super(message);
    this.status = status;
  }
}

export async function hasDeliveredPurchase(
  userId: string,
  productId: string
): Promise<boolean> {
  if (!mongoose.isValidObjectId(userId) || !mongoose.isValidObjectId(productId)) {
    return false;
  }
  await connectToDatabase();
  const exists = await Order.exists({
    user: userId,
    status: "DELIVERED",
    "items.product": productId,
  });
  return Boolean(exists);
}

export async function recalculateProductRating(productId: string) {
  await connectToDatabase();
  const stats = await Review.aggregate([
    { $match: { product: new mongoose.Types.ObjectId(productId) } },
    {
      $group: {
        _id: "$product",
        avgRating: { $avg: "$rating" },
        numReviews: { $sum: 1 },
      },
    },
  ]);

  const rating = stats[0] ? Math.round(stats[0].avgRating * 10) / 10 : 0;
  const numReviews = stats[0] ? stats[0].numReviews : 0;

  await Product.findByIdAndUpdate(productId, { rating, numReviews });
}

export async function getProductReviews(productId: string): Promise<ReviewDTO[]> {
  if (!mongoose.isValidObjectId(productId)) return [];
  await connectToDatabase();

  const docs = await Review.find({ product: productId })
    .populate("user", "name image")
    .sort({ createdAt: -1 })
    .lean();

  return docs.map((r) => {
    const u = r.user as unknown as { _id: unknown; name?: string; image?: string };
    return {
      _id: String(r._id),
      product: String(r.product),
      user: {
        _id: String(u?._id ?? ""),
        name: String(u?.name ?? "Customer"),
        image: u?.image,
      },
      rating: Number(r.rating),
      comment: String(r.comment),
      verifiedPurchase: Boolean(r.verifiedPurchase),
      createdAt: new Date(r.createdAt).toISOString(),
      updatedAt: new Date(r.updatedAt).toISOString(),
    };
  });
}

export async function upsertUserReview(params: {
  userId: string;
  productId: string;
  rating: number;
  comment: string;
}) {
  if (!mongoose.isValidObjectId(params.productId)) {
    throw new ReviewServiceError("Product not found.", 404);
  }

  const verified = await hasDeliveredPurchase(params.userId, params.productId);
  if (!verified) {
    throw new ReviewServiceError(
      "Only customers with a delivered order for this product can leave a review.",
      403
    );
  }

  await connectToDatabase();
  await Review.findOneAndUpdate(
    { product: params.productId, user: params.userId },
    {
      $set: {
        rating: params.rating,
        comment: params.comment,
        verifiedPurchase: true,
      },
    },
    { upsert: true, new: true }
  );

  await recalculateProductRating(params.productId);
}

export async function deleteReview(
  reviewId: string,
  actorId: string,
  actorRole: UserRole
) {
  if (!mongoose.isValidObjectId(reviewId)) {
    throw new ReviewServiceError("Review not found.", 404);
  }

  await connectToDatabase();
  const review = await Review.findById(reviewId);
  if (!review) {
    throw new ReviewServiceError("Review not found.", 404);
  }

  if (
    actorRole !== "ADMIN" &&
    actorRole !== "MANAGER" &&
    String(review.user) !== actorId
  ) {
    throw new ReviewServiceError("You can only delete your own review.", 403);
  }

  const productId = String(review.product);
  await Review.findByIdAndDelete(reviewId);
  await recalculateProductRating(productId);
  return productId;
}
