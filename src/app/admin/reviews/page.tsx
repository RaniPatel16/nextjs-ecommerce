import Link from "next/link";
import { connectToDatabase } from "@/lib/mongodb";
import { Review } from "@/models/Review";
import { DeleteAdminReviewButton } from "@/components/admin/DeleteAdminReviewButton";

export const dynamic = "force-dynamic";

export default async function AdminReviewsPage() {
  await connectToDatabase();

  const reviews = await Review.find({})
    .populate("user", "name email")
    .populate("product", "name")
    .sort({ createdAt: -1 })
    .limit(50)
    .lean();

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-900">Product Reviews</h2>
      <div className="rounded-xl border border-slate-200 bg-white overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-600">
            <tr>
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Rating</th>
              <th className="px-4 py-3">Comment</th>
              <th className="px-4 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {reviews.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                  No customer reviews yet.
                </td>
              </tr>
            ) : (
              reviews.map((r) => {
                const user = r.user as unknown as { name?: string; email?: string };
                const product = r.product as unknown as { _id?: unknown; name?: string };
                return (
                  <tr key={String(r._id)}>
                    <td className="px-4 py-3 font-medium">
                      {product?._id ? (
                        <Link
                          href={`/products/${String(product._id)}`}
                          className="text-slate-900 hover:underline"
                        >
                          {product.name || "Product"}
                        </Link>
                      ) : (
                        "Product"
                      )}
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {user?.name || "Customer"}
                    </td>
                    <td className="px-4 py-3 font-semibold">{r.rating} / 5</td>
                    <td className="px-4 py-3 text-slate-700 max-w-md truncate">
                      {r.comment}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <DeleteAdminReviewButton reviewId={String(r._id)} />
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
