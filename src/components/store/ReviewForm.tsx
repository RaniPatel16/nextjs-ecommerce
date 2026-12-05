"use client";

import { useActionState, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { deleteReviewAction, saveReviewAction } from "@/actions/review.actions";

export function ReviewForm({
  productId,
  existingReview,
}: {
  productId: string;
  existingReview?: { _id: string; rating: number; comment: string } | null;
}) {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(saveReviewAction, null);
  const [rating, setRating] = useState(existingReview?.rating ?? 5);
  const [comment, setComment] = useState(existingReview?.comment ?? "");
  const [deleting, startDelete] = useTransition();

  function handleDelete() {
    if (!existingReview) return;
    startDelete(async () => {
      const res = await deleteReviewAction(existingReview._id);
      if (res.success) {
        setComment("");
        setRating(5);
        router.refresh();
      }
    });
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-gray-50 p-5 space-y-4">
      <h3 className="text-base font-bold text-gray-900">
        {existingReview ? "Edit Your Review" : "Write a Verified Review"}
      </h3>

      {state?.message && (
        <div
          role="alert"
          className={`rounded-lg border px-3 py-2 text-sm ${
            state.success
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {state.message}
        </div>
      )}

      <form action={formAction} className="space-y-4" noValidate>
        <input type="hidden" name="productId" value={productId} />

        <div>
          <label htmlFor="review-rating" className="block text-sm font-medium text-gray-700">
            Rating (1 to 5)
          </label>
          <select
            id="review-rating"
            name="rating"
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
            className="mt-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
          >
            {[5, 4, 3, 2, 1].map((val) => (
              <option key={val} value={val}>
                {val} Star{val > 1 ? "s" : ""}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="review-comment" className="block text-sm font-medium text-gray-700">
            Your Review
          </label>
          <textarea
            id="review-comment"
            name="comment"
            rows={3}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            aria-describedby={state?.fieldErrors?.comment ? "review-comment-err" : undefined}
            placeholder="Share your experience with this product..."
            className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
          />
          {state?.fieldErrors?.comment?.[0] && (
            <p id="review-comment-err" role="alert" className="mt-1 text-xs text-red-600">
              {state.fieldErrors.comment[0]}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={pending || deleting}
            className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-800 disabled:opacity-60"
          >
            {pending
              ? "Saving..."
              : existingReview
              ? "Update Review"
              : "Submit Review"}
          </button>

          {existingReview && (
            <button
              type="button"
              disabled={deleting || pending}
              onClick={handleDelete}
              className="rounded-lg border border-red-300 bg-white px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-60"
            >
              {deleting ? "Deleting..." : "Delete Review"}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
