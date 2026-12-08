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
    <section className="mt-12 border-t border-[#EAEAEC] pt-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-sm border border-[#EAEAEC] bg-[#F5F5F6] p-5">
        <div>
          <h2 className="text-base font-extrabold uppercase tracking-wider text-[#282C3F]">
            Customer Reviews
          </h2>
          <p className="text-xs text-[#696B79]">
            Verified feedback from customers with delivered orders
          </p>
        </div>

        <div className="flex items-center gap-2.5 rounded-sm bg-white px-4 py-2 border border-[#EAEAEC]">
          <Star className="h-4 w-4 fill-[#FF3F6C] text-[#FF3F6C]" />
          <span className="text-base font-extrabold text-[#282C3F]">
            {averageRating.toFixed(1)}
          </span>
          <span className="text-xs text-[#696B79]">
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
        <p className="text-xs text-[#696B79]">
          Only customers with a delivered order containing this product can submit
          a verified review.
        </p>
      )}

      {reviews.length === 0 ? (
        <div className="rounded-sm border border-dashed border-[#EAEAEC] bg-white p-8 text-center text-xs text-[#696B79]">
          No reviews yet. Be the first after delivery!
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {reviews.map((review) => (
            <article
              key={review._id}
              className="rounded-sm border border-[#EAEAEC] bg-white p-4 space-y-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-xs text-[#282C3F]">
                    {review.user.name}
                  </span>
                  {review.verifiedPurchase && (
                    <span className="inline-flex items-center gap-1 rounded-sm bg-[#F5F5F6] px-2 py-0.5 text-[10px] font-bold uppercase text-[#B78B55]">
                      <BadgeCheck className="h-3 w-3" /> Verified Buyer
                    </span>
                  )}
                </div>
                <span className="text-[11px] text-[#696B79]">
                  {new Date(review.createdAt).toLocaleDateString()}
                </span>
              </div>

              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className={`h-3.5 w-3.5 ${
                      idx < review.rating
                        ? "fill-[#FF3F6C] text-[#FF3F6C]"
                        : "text-[#EAEAEC]"
                    }`}
                  />
                ))}
              </div>

              <p className="text-xs text-[#282C3F] leading-relaxed">
                {review.comment}
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
