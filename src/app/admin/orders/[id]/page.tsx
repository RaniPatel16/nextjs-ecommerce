import Link from "next/link";
import { notFound } from "next/navigation";
import { requireStaff } from "@/lib/auth-helpers";
import { getOrderById } from "@/lib/services/order.service";
import { STATUS_BADGE_STYLES } from "@/lib/order-status";
import { OrderActionButtons } from "@/components/orders/OrderActionButtons";

export const dynamic = "force-dynamic";

export default async function AdminOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const staff = await requireStaff();
  const { id } = await params;

  const order = await getOrderById(id, staff.id, staff.role);
  if (!order) {
    notFound();
  }

  const customer =
    typeof order.user === "object"
      ? `${order.user.name} (${order.user.email})`
      : order.user;

  return (
    <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <Link
            href="/admin/orders"
            className="text-xs font-medium text-slate-500 hover:underline"
          >
            &larr; Back to Admin Orders
          </Link>
          <h2 className="mt-1 text-2xl font-bold text-slate-900">
            Order {order.orderNumber}
          </h2>
          <p className="text-xs text-slate-500">Customer: {customer}</p>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            STATUS_BADGE_STYLES[order.status]
          }`}
        >
          {order.status}
        </span>
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Allowed Status Transitions
        </h3>
        <OrderActionButtons
          orderId={order._id}
          currentStatus={order.status}
          role={staff.role}
          deliveredAt={order.deliveredAt}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-xl bg-slate-50 p-4 text-sm space-y-1">
          <h3 className="font-semibold text-slate-900">Shipping Address</h3>
          <p>{order.shippingAddress.fullName}</p>
          <p>{order.shippingAddress.addressLine}</p>
          <p>
            {order.shippingAddress.city}, {order.shippingAddress.state}{" "}
            {order.shippingAddress.pincode}
          </p>
          <p>Phone: {order.shippingAddress.phone}</p>
        </div>

        <div className="rounded-xl bg-slate-50 p-4 text-sm space-y-1.5">
          <h3 className="font-semibold text-slate-900">Order Totals (COD)</h3>
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>${order.subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>Shipping Fee</span>
            <span>
              {order.shippingFee === 0 ? "Free" : `$${order.shippingFee.toFixed(2)}`}
            </span>
          </div>
          <div className="border-t border-slate-200 pt-1.5 flex justify-between font-bold">
            <span>Total</span>
            <span>${order.total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
          Items
        </h3>
        <ul className="mt-2 divide-y divide-slate-100 text-sm">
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
      </div>

      <div>
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
          Status History
        </h3>
        <ol className="mt-2 space-y-2 border-l-2 border-slate-200 pl-4 text-sm">
          {order.statusHistory.map((h, idx) => (
            <li key={idx}>
              <span className="font-semibold text-slate-900">{h.status}</span>{" "}
              <span className="text-xs text-slate-500">
                ({h.role}) &bull; {new Date(h.changedAt).toLocaleString()}
              </span>
              {h.note && <p className="text-xs text-slate-600">Note: {h.note}</p>}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
