import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { getCurrentUser } from "@/lib/auth-helpers";
import { getOrderById } from "@/lib/services/order.service";
import { ClearCartOnMount } from "@/components/orders/ClearCartOnMount";

export const dynamic = "force-dynamic";

export default async function OrderSuccessPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  const { id } = await params;
  const order = await getOrderById(id, user.id, user.role);
  if (!order) {
    notFound();
  }

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-8 space-y-6">
      <ClearCartOnMount />

      <div className="flex items-center gap-3 text-emerald-700">
        <CheckCircle2 className="h-8 w-8" />
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Order Placed Successfully!
          </h1>
          <p className="text-sm text-gray-600">
            Order Number: <span className="font-semibold">{order.orderNumber}</span>{" "}
            &bull; Status:{" "}
            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
              {order.status}
            </span>
          </p>
        </div>
      </div>

      <div className="rounded-xl bg-gray-50 p-4 text-sm text-gray-700 space-y-1">
        <p className="font-semibold text-gray-900">Shipping Address</p>
        <p>{order.shippingAddress.fullName}</p>
        <p>{order.shippingAddress.addressLine}</p>
        <p>
          {order.shippingAddress.city}, {order.shippingAddress.state}{" "}
          {order.shippingAddress.pincode}
        </p>
        <p>Phone: {order.shippingAddress.phone}</p>
      </div>

      <div>
        <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-500">
          Ordered Items
        </h2>
        <ul className="mt-3 divide-y divide-gray-100 text-sm">
          {order.items.map((item, idx) => (
            <li key={idx} className="py-2.5 flex justify-between">
              <span>
                {item.name} ({item.variant}) &times; {item.quantity}
              </span>
              <span className="font-semibold">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-3 border-t border-gray-200 pt-3 flex justify-between text-base font-bold text-gray-900">
          <span>Total (Cash on Delivery)</span>
          <span>${order.total.toFixed(2)}</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 pt-2">
        <Link
          href={`/orders/${order._id}`}
          className="rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-800"
        >
          View Order
        </Link>
        <Link
          href="/products"
          className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
