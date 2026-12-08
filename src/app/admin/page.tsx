import { Suspense } from "react";
import Link from "next/link";
import { getAdminDashboardStats } from "@/lib/services/stats.service";
import { STATUS_BADGE_STYLES } from "@/lib/order-status";
import { RevenueCards } from "@/components/admin/RevenueCards";
import type { OrderStatus } from "@/types";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const stats = await getAdminDashboardStats();
  const totalSafe = Math.max(1, stats.orders.total);

  const pipelineRows = [
    { label: "Pending Review", value: stats.orders.pending, bar: "bg-[#B78B55]" },
    {
      label: "Confirmed / Shipped",
      value: stats.orders.inProgress,
      bar: "bg-[#282C3F]",
    },
    { label: "Delivered", value: stats.orders.delivered, bar: "bg-emerald-600" },
    {
      label: "Return Requests",
      value: stats.orders.returnRequested,
      bar: "bg-[#FF3F6C]",
    },
    {
      label: "Cancelled / Rejected",
      value: stats.orders.cancelledOrRejected,
      bar: "bg-gray-400",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-sm border border-[#EAEAEC] bg-white p-5">
        <div>
          <h2 className="text-lg font-extrabold uppercase tracking-wider text-[#282C3F]">
            VELMORA Operations Dashboard
          </h2>
          <p className="text-xs text-[#696B79]">
            Live order metrics, inventory alerts, and COD revenue ledger
          </p>
        </div>
        <div className="flex flex-wrap gap-3 text-xs">
          <div className="rounded-sm bg-[#F5F5F6] border border-[#EAEAEC] px-4 py-2">
            <span className="text-[#696B79]">Total Orders: </span>
            <strong className="text-[#282C3F]">{stats.orders.total}</strong>
          </div>
          <div className="rounded-sm bg-[#F5F5F6] border border-[#EAEAEC] px-4 py-2">
            <span className="text-[#696B79]">Active Products: </span>
            <strong className="text-[#282C3F]">{stats.totalProducts}</strong>
          </div>
          <div className="rounded-sm bg-[#F5F5F6] border border-[#EAEAEC] px-4 py-2">
            <span className="text-[#696B79]">Customers: </span>
            <strong className="text-[#282C3F]">{stats.totalCustomers}</strong>
          </div>
        </div>
      </div>

      <section className="space-y-2.5">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#282C3F]">
          Revenue Ledger (COD Delivered Sales &minus; Approved Returns)
        </h3>
        <Suspense
          fallback={
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-24 animate-pulse rounded-sm bg-[#EAEAEC]" />
              ))}
            </div>
          }
        >
          <RevenueCards />
        </Suspense>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-6">
          <section className="rounded-sm border border-[#EAEAEC] bg-white p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#282C3F]">
                Order Fulfillment Pipeline
              </h3>
              <Link
                href="/admin/orders"
                className="text-xs font-bold uppercase text-[#FF3F6C] hover:underline"
              >
                Open Pending Queue &rarr;
              </Link>
            </div>
            <div className="space-y-3">
              {pipelineRows.map((row) => (
                <div key={row.label} className="space-y-1">
                  <div className="flex justify-between text-xs font-medium text-[#282C3F]">
                    <span>{row.label}</span>
                    <span className="font-bold">{row.value}</span>
                  </div>
                  <div className="h-2 w-full rounded-sm bg-[#F5F5F6] overflow-hidden">
                    <div
                      className={`h-full ${row.bar}`}
                      style={{ width: `${Math.round((row.value / totalSafe) * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-sm border border-[#EAEAEC] bg-white p-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#EAEAEC]">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#282C3F]">
                Recent Orders Feed
              </h3>
              <Link
                href="/admin/orders?status=ALL"
                className="text-xs font-bold uppercase text-[#FF3F6C] hover:underline"
              >
                View All &rarr;
              </Link>
            </div>
            {stats.recentOrders.length === 0 ? (
              <p className="py-6 text-xs text-[#696B79]">No orders placed yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-[#EAEAEC] text-[#696B79] uppercase">
                    <tr>
                      <th className="py-2.5">Order</th>
                      <th className="py-2.5">Customer</th>
                      <th className="py-2.5">Status</th>
                      <th className="py-2.5 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EAEAEC]">
                    {stats.recentOrders.map((order) => (
                      <tr key={order._id}>
                        <td className="py-2.5 font-bold">
                          <Link
                            href={`/admin/orders/${order._id}`}
                            className="text-[#282C3F] hover:text-[#FF3F6C]"
                          >
                            {order.orderNumber}
                          </Link>
                        </td>
                        <td className="py-2.5 text-[#696B79]">{order.customerName}</td>
                        <td className="py-2.5">
                          <span
                            className={`rounded-sm px-2 py-0.5 text-[10px] font-bold uppercase ${
                              STATUS_BADGE_STYLES[order.status as OrderStatus]
                            }`}
                          >
                            {order.status}
                          </span>
                        </td>
                        <td className="py-2.5 text-right font-bold text-[#282C3F]">
                          ${order.total.toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>

        <section className="lg:col-span-4 rounded-sm border border-[#EAEAEC] bg-white p-5 h-fit space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#EAEAEC]">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#282C3F]">
              Low-Stock Alerts (&le; 5)
            </h3>
            <Link
              href="/admin/products"
              className="text-xs font-bold uppercase text-[#FF3F6C] hover:underline"
            >
              Manage
            </Link>
          </div>
          {stats.lowStockProducts.length === 0 ? (
            <p className="py-4 text-xs text-[#696B79]">
              All active products have healthy stock.
            </p>
          ) : (
            <ul className="divide-y divide-[#EAEAEC] text-xs">
              {stats.lowStockProducts.map((p) => (
                <li key={p._id} className="py-2.5 flex items-center justify-between gap-2">
                  <Link
                    href={`/admin/products/${p._id}/edit`}
                    className="font-semibold text-[#282C3F] hover:text-[#FF3F6C] truncate"
                  >
                    {p.name}
                  </Link>
                  <span className="shrink-0 rounded-sm bg-[#FF3F6C]/10 px-2 py-0.5 text-[10px] font-bold text-[#FF3F6C]">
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
