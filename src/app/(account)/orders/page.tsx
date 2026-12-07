import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth-helpers";
import { getUserOrders } from "@/lib/services/order.service";
import { STATUS_BADGE_STYLES } from "@/lib/order-status";

export const dynamic = "force-dynamic";

const FILTER_TABS = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "delivered", label: "Delivered" },
  { key: "cancelled", label: "Cancelled" },
  { key: "returns", label: "Returns" },
];

export default async function MyOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login?callbackUrl=/orders");
  }

  if (user.role !== "USER") {
    return (
      <div className="rounded-2xl border border-indigo-200 bg-white p-8 text-center space-y-4">
        <h1 className="text-2xl font-bold text-indigo-950">
          Operations Staff Account ({user.role})
        </h1>
        <p className="text-sm text-stone-600">
          Staff accounts do not place personal orders. Manage all customer orders
          in the Operations Console.
        </p>
        <Link
          href="/admin/orders"
          className="inline-block rounded-full bg-indigo-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-900"
        >
          Open Admin Orders
        </Link>
      </div>
    );
  }

  const params = await searchParams;
  const activeTab = params.status || "all";
  const orders = await getUserOrders(user.id, activeTab);

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">My Orders</h1>
        <p className="text-sm text-gray-500">
          Track your purchases, cancel active orders, or request returns.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-gray-200 pb-3">
        {FILTER_TABS.map((tab) => (
          <Link
            key={tab.key}
            href={tab.key === "all" ? "/orders" : `/orders?status=${tab.key}`}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              activeTab === tab.key
                ? "bg-gray-900 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {tab.label}
          </Link>
        ))}
      </div>

      {orders.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 p-10 text-center">
          <p className="text-sm text-gray-600">No orders found in this view.</p>
          <Link
            href="/products"
            className="mt-4 inline-block rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <Link
              key={order._id}
              href={`/orders/${order._id}`}
              className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-gray-200 p-4 hover:border-gray-400 transition"
            >
              <div>
                <p className="font-semibold text-gray-900">{order.orderNumber}</p>
                <p className="text-xs text-gray-500">
                  {new Date(order.createdAt).toLocaleDateString()} &bull;{" "}
                  {order.items.reduce((s, i) => s + i.quantity, 0)} item(s)
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    STATUS_BADGE_STYLES[order.status]
                  }`}
                >
                  {order.status}
                </span>
                <span className="text-sm font-bold text-gray-900">
                  ${order.total.toFixed(2)}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
