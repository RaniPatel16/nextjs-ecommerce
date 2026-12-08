import Link from "next/link";
import { getAdminOrders } from "@/lib/services/order.service";
import { STATUS_BADGE_STYLES } from "@/lib/order-status";

export const dynamic = "force-dynamic";

const ORDER_TABS = [
  { key: "PENDING", label: "Pending" },
  { key: "ALL", label: "All" },
  { key: "CONFIRMED", label: "Confirmed" },
  { key: "SHIPPED", label: "Shipped" },
  { key: "DELIVERED", label: "Delivered" },
  { key: "CANCELLED", label: "Cancelled" },
  { key: "REJECTED", label: "Rejected" },
  { key: "RETURN_REQUESTED", label: "Return Requested" },
  { key: "RETURNED", label: "Returned" },
];

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; search?: string; page?: string }>;
}) {
  const params = await searchParams;
  const activeStatus = params.status || "PENDING";
  const page = Math.max(1, Number(params.page) || 1);

  const result = await getAdminOrders({
    status: activeStatus,
    search: params.search,
    page,
    limit: 10,
  });

  function buildHref(overrides: { status?: string; page?: number }) {
    const qs = new URLSearchParams();
    qs.set("status", overrides.status ?? activeStatus);
    if (params.search) qs.set("search", params.search);
    if (overrides.page && overrides.page > 1) {
      qs.set("page", String(overrides.page));
    }
    return `/admin/orders?${qs.toString()}`;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-xl font-extrabold uppercase tracking-wider text-[#282C3F]">Manage Orders</h2>

        <form method="GET" action="/admin/orders" className="flex gap-2">
          <input type="hidden" name="status" value={activeStatus} />
          <input
            type="text"
            name="search"
            defaultValue={params.search ?? ""}
            placeholder="Order # or customer email..."
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
          />
          <button
            type="submit"
            className="rounded-sm bg-[#282C3F] px-3 py-1.5 text-xs font-bold uppercase text-white hover:bg-[#FF3F6C]"
          >
            Search
          </button>
        </form>
      </div>

      <div className="flex flex-wrap gap-2">
        {ORDER_TABS.map((tab) => (
          <Link
            key={tab.key}
            href={buildHref({ status: tab.key, page: 1 })}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              activeStatus === tab.key
                ? "bg-slate-900 text-white"
                : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
            }`}
          >
            {tab.label}
          </Link>
        ))}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-600">
            <tr>
              <th className="px-4 py-3">Order #</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Items</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {result.orders.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-slate-500">
                  No orders match this filter.
                </td>
              </tr>
            ) : (
              result.orders.map((order) => {
                const customer =
                  typeof order.user === "object"
                    ? `${order.user.name} (${order.user.email})`
                    : order.user;
                return (
                  <tr key={order._id}>
                    <td className="px-4 py-3 font-semibold text-slate-900">
                      {order.orderNumber}
                    </td>
                    <td className="px-4 py-3 text-slate-600">{customer}</td>
                    <td className="px-4 py-3 text-slate-500">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3">
                      {order.items.reduce((s, i) => s + i.quantity, 0)}
                    </td>
                    <td className="px-4 py-3 font-semibold">
                      ${order.total.toFixed(2)}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          STATUS_BADGE_STYLES[order.status]
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link
                        href={`/admin/orders/${order._id}`}
                        className="text-xs font-semibold text-amber-600 hover:underline"
                      >
                        View / Update
                      </Link>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {result.totalPages > 1 && (
        <div className="flex items-center justify-center gap-3">
          {page > 1 && (
            <Link
              href={buildHref({ page: page - 1 })}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
            >
              Previous
            </Link>
          )}
          <span className="text-sm text-slate-600">
            Page {result.page} of {result.totalPages}
          </span>
          {page < result.totalPages && (
            <Link
              href={buildHref({ page: page + 1 })}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
            >
              Next
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
