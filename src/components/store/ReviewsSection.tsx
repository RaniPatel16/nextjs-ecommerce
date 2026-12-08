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
    <section className="mt-12 border-t border-stone-200 pt-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-5">
        <div>
          <h2 className="text-xl font-bold text-stone-900">
            Verified Customer Reviews
          </h2>
          <p className="text-xs text-stone-500">
            Feedback submitted exclusively by customers with delivered orders
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-xl bg-[#fbf9f6] px-4 py-2.5 border border-stone-200">
          <Star className="h-5 w-5 fill-amber-500 text-amber-500" />
          <span className="text-lg font-bold text-stone-900">
            {averageRating.toFixed(1)}
          </span>
          <span className="text-xs text-stone-500">
            / 5 ({numReviews} reviews)
          </span>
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
        <p className="text-xs text-stone-500">
          Only customers with a delivered order containing this product can submit
          a verified review.
        </p>
      )}

      {reviews.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-8 text-center text-sm text-stone-500">
          No reviews yet. Be the first after delivery!
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {reviews.map((review) => (
            <article
              key={review._id}
              className="rounded-2xl border border-stone-200 bg-white p-5 space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm text-stone-900">
                    {review.user.name}
                  </span>
                  {review.verifiedPurchase && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2 py-0.5 text-xs font-medium text-rose-900">
                      <BadgeCheck className="h-3.5 w-3.5" /> Verified Purchase
                    </span>
                  )}
                </div>
                <span className="text-xs text-stone-400">
                  {new Date(review.createdAt).toLocaleDateString()}
                </span>
              </div>

              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className={`h-3.5 w-3.5 ${
                      idx < review.rating
                        ? "fill-amber-500 text-amber-500"
                        : "text-stone-300"
                    }`}
                  />
                ))}
              </div>

              <p className="text-sm text-stone-700 leading-relaxed">
                {review.comment}
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
