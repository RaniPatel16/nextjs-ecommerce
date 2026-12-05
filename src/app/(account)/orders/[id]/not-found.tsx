import Link from "next/link";

export default function OrderNotFound() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
      <h1 className="text-2xl font-bold text-gray-900">Order Not Found</h1>
      <p className="mt-2 text-sm text-gray-600">
        We could not find this order, or you do not have permission to view it.
      </p>
      <Link
        href="/orders"
        className="mt-5 inline-block rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white"
      >
        Back to My Orders
      </Link>
    </div>
  );
}
