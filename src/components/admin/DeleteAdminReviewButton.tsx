"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { deleteReviewAction } from "@/actions/review.actions";

export function DeleteAdminReviewButton({ reviewId }: { reviewId: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function handleDelete() {
    if (!window.confirm("Delete this customer review?")) return;
    startTransition(async () => {
      await deleteReviewAction(reviewId);
      router.refresh();
    });
  }

  return (
    <button
      type="button"
      disabled={pending}
      onClick={handleDelete}
      className="text-xs font-semibold text-red-600 hover:underline disabled:opacity-50"
    >
      {pending ? "Deleting..." : "Delete"}
    </button>
  );
}
