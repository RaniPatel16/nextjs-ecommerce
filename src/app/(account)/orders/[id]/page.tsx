import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth-helpers";
import { getOrderById } from "@/lib/services/order.service";
import { STATUS_BADGE_STYLES } from "@/lib/order-status";
import { OrderActionButtons } from "@/components/orders/OrderActionButtons";

export const dynamic = "force-dynamic";

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login?callbackUrl=/orders");
  }

  const { id } = await params;
  // On storefront /orders/[id], only allow viewing the signed-in user's own order
  const order = await getOrderById(id, user.id, "USER");
  if (!order) {
    notFound();
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 pb-4">
        <div>
          <Link href="/orders" className="text-xs font-medium text-gray-500 hover:underline">
            &larr; Back to My Orders
          </Link>
          <h1 className="mt-1 text-2xl font-bold text-gray-900">
            Order {order.orderNumber}
          </h1>
          <p className="text-xs text-gray-500">
            Placed on {new Date(order.createdAt).toLocaleString()}
          </p>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            STATUS_BADGE_STYLES[order.status]
          }`}
        >
          {order.status}
        </span>
      </div>

      <OrderActionButtons
        orderId={order._id}
        currentStatus={order.status}
        role="USER"
        deliveredAt={order.deliveredAt}
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-xl bg-gray-50 p-4 text-sm space-y-1">
          <h2 className="font-semibold text-gray-900">Shipping Address</h2>
          <p>{order.shippingAddress.fullName}</p>
          <p>{order.shippingAddress.addressLine}</p>
          <p>
            {order.shippingAddress.city}, {order.shippingAddress.state}{" "}
            {order.shippingAddress.pincode}
          </p>
          <p>Phone: {order.shippingAddress.phone}</p>
        </div>

        <div className="rounded-xl bg-gray-50 p-4 text-sm space-y-1.5">
          <h2 className="font-semibold text-gray-900">Payment Summary (COD)</h2>
          <div className="flex justify-between text-gray-600">
            <span>Subtotal</span>
            <span>${order.subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>Shipping</span>
            <span>
              {order.shippingFee === 0 ? "Free" : `$${order.shippingFee.toFixed(2)}`}
            </span>
          </div>
          <div className="border-t border-gray-200 pt-1.5 flex justify-between font-bold text-gray-900">
            <span>Total</span>
            <span>${order.total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-500">
          Items
        </h2>
        <ul className="mt-3 divide-y divide-gray-100 text-sm">
          {order.items.map((item, idx) => (
            <li key={idx} className="py-3 flex justify-between gap-4">
              <div>
                <Link
                  href={`/products/${item.product}`}
                  className="font-medium text-gray-900 hover:underline"
                >
                  {item.name}
                </Link>
                <p className="text-xs text-gray-500">
                  Variant: {item.variant} &bull; Qty: {item.quantity}
                </p>
              </div>
              <span className="font-semibold text-gray-900">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-500">
          Status Timeline
        </h2>
        <ol className="mt-3 space-y-3 border-l-2 border-gray-200 pl-4">
          {order.statusHistory.map((entry, idx) => (
            <li key={idx} className="text-sm">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-gray-900">{entry.status}</span>
                <span className="text-xs text-gray-500">
                  ({entry.role}) &bull; {new Date(entry.changedAt).toLocaleString()}
                </span>
              </div>
              {entry.note && (
                <p className="mt-0.5 text-xs text-gray-600">Note: {entry.note}</p>
              )}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
