import { Suspense } from "react";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth-helpers";
import { getAdminDashboardStats } from "@/lib/services/stats.service";
import { STATUS_BADGE_STYLES } from "@/lib/order-status";
import { RevenueCards } from "@/components/admin/RevenueCards";
import type { OrderStatus } from "@/types";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [staff, stats] = await Promise.all([
    getCurrentUser(),
    getAdminDashboardStats(),
  ]);

  const isAdmin = staff?.role === "ADMIN";

  const orderCards = [
    { label: "Total Orders", value: stats.orders.total },
    { label: "Pending Orders", value: stats.orders.pending },
    { label: "In Progress (Confirmed / Shipped)", value: stats.orders.inProgress },
    { label: "Delivered Orders", value: stats.orders.delivered },
    { label: "Cancelled / Rejected", value: stats.orders.cancelledOrRejected },
    { label: "Return Requests", value: stats.orders.returnRequested },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-2xl font-bold text-indigo-950">Dashboard Overview</h2>
        <div className="flex gap-3 text-sm">
          <span className="rounded-xl bg-white border border-slate-200 px-3.5 py-1.5 font-medium">
            Active Products: <strong>{stats.totalProducts}</strong>
          </span>
          <span className="rounded-xl bg-white border border-slate-200 px-3.5 py-1.5 font-medium">
            Customers: <strong>{stats.totalCustomers}</strong>
          </span>
        </div>
      </div>

      {isAdmin ? (
        <section className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-700">
            Revenue Ledger (COD Delivered Sales &minus; Approved Returns)
          </h3>
          <Suspense
            fallback={
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="h-24 animate-pulse rounded-xl bg-slate-200" />
                ))}
              </div>
            }
          >
            <RevenueCards />
          </Suspense>
        </section>
      ) : (
        <div className="rounded-2xl border border-indigo-200 bg-indigo-50 px-5 py-4 text-sm text-indigo-900">
          Signed in as <strong>MANAGER</strong>. You can manage orders and
          products. Financial revenue ledger and user role controls are restricted
          to <strong>ADMIN</strong>.
        </div>
      )}

      <section className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Order Statistics
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {orderCards.map((card) => (
            <div
              key={card.label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                {card.label}
              </p>
              <p className="mt-2 text-2xl font-bold text-indigo-950">{card.value}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <section className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="font-bold text-indigo-950">Recent Orders</h3>
            <Link
              href="/admin/orders?status=ALL"
              className="text-xs font-semibold text-teal-700 hover:underline"
            >
              View All &rarr;
            </Link>
          </div>
          {stats.recentOrders.length === 0 ? (
            <p className="py-6 text-sm text-slate-500">No orders placed yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-100 text-xs text-slate-500">
                  <tr>
                    <th className="py-2.5">Order</th>
                    <th className="py-2.5">Customer</th>
                    <th className="py-2.5">Status</th>
                    <th className="py-2.5 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {stats.recentOrders.map((order) => (
                    <tr key={order._id}>
                      <td className="py-2.5 font-medium">
                        <Link
                          href={`/admin/orders/${order._id}`}
                          className="text-indigo-900 hover:underline"
                        >
                          {order.orderNumber}
                        </Link>
                      </td>
                      <td className="py-2.5 text-slate-600">{order.customerName}</td>
                      <td className="py-2.5">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            STATUS_BADGE_STYLES[order.status as OrderStatus]
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="py-2.5 text-right font-semibold">
                        ${order.total.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="font-bold text-indigo-950">Low-Stock Products (&le; 5)</h3>
            <Link
              href="/admin/products"
              className="text-xs font-semibold text-teal-700 hover:underline"
            >
              Manage
            </Link>
          </div>
          {stats.lowStockProducts.length === 0 ? (
            <p className="py-6 text-sm text-slate-500">
              All active products have healthy stock.
            </p>
          ) : (
            <ul className="divide-y divide-slate-100 text-sm">
              {stats.lowStockProducts.map((p) => (
                <li key={p._id} className="py-2.5 flex items-center justify-between">
                  <Link
                    href={`/admin/products/${p._id}/edit`}
                    className="font-medium text-slate-800 hover:underline truncate max-w-44"
                  >
                    {p.name}
                  </Link>
                  <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-semibold text-rose-700">
                    {p.stock} left
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
