import { Star, BadgeCheck } from "lucide-react";
import { getCurrentUser } from "@/lib/auth-helpers";
import {
  getProductReviews,
  hasDeliveredPurchase,
} from "@/lib/services/review.service";
import { ReviewForm } from "./ReviewForm";

export async function ReviewsSection({
  productId,
  averageRating,
  numReviews,
}: {
  productId: string;
  averageRating: number;
  numReviews: number;
}) {
  const [user, reviews] = await Promise.all([
    getCurrentUser(),
    getProductReviews(productId),
  ]);

  const canReview = user ? await hasDeliveredPurchase(user.id, productId) : false;
  const userReview = user
    ? reviews.find((r) => r.user._id === user.id) ?? null
    : null;

  return (
    <section className="mt-12 border-t border-gray-200 pt-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Customer Reviews</h2>
          <div className="mt-1 flex items-center gap-2 text-sm text-gray-600">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            <span className="font-semibold text-gray-900">
              {averageRating.toFixed(1)} out of 5
            </span>
            <span>({numReviews} reviews)</span>
          </div>
        </div>
      </div>

      {canReview ? (
        <ReviewForm
          productId={productId}
          existingReview={
            userReview
              ? {
                  _id: userReview._id,
                  rating: userReview.rating,
                  comment: userReview.comment,
                }
              : null
          }
        />
      ) : (
        <p className="text-xs text-gray-500">
          Only customers with a delivered order containing this product can submit
          a verified review.
        </p>
      )}

      {reviews.length === 0 ? (
        <p className="text-sm text-gray-500">No reviews yet. Be the first after delivery!</p>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <article
              key={review._id}
              className="rounded-xl border border-gray-200 bg-white p-4 space-y-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm text-gray-900">
                    {review.user.name}
                  </span>
                  {review.verifiedPurchase && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">
                      <BadgeCheck className="h-3.5 w-3.5" /> Verified Purchase
                    </span>
                  )}
                </div>
                <span className="text-xs text-gray-400">
                  {new Date(review.createdAt).toLocaleDateString()}
                </span>
              </div>

              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className={`h-3.5 w-3.5 ${
                      idx < review.rating
                        ? "fill-amber-400 text-amber-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>

              <p className="text-sm text-gray-700">{review.comment}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
