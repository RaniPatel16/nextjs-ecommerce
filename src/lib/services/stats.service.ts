import { connectToDatabase } from "@/lib/mongodb";
import { Order } from "@/models/Order";
import { Product } from "@/models/Product";
import { RevenueEntry } from "@/models/RevenueEntry";
import { User } from "@/models/User";
import { getDashboardDateRanges } from "@/lib/date-ranges";

async function sumRevenueInRange(start: Date, end: Date): Promise<number> {
  const result = await RevenueEntry.aggregate([
    { $match: { createdAt: { $gte: start, $lt: end } } },
    { $group: { _id: null, total: { $sum: "$amount" } } },
  ]);
  return Number(result[0]?.total ?? 0);
}

export async function getRevenueStats() {
  await connectToDatabase();
  const { now, todayStart, yesterdayStart, thisWeekStart, lastWeekStart } =
    getDashboardDateRanges();

  const [today, yesterday, thisWeek, lastWeek] = await Promise.all([
    sumRevenueInRange(todayStart, now),
    sumRevenueInRange(yesterdayStart, todayStart),
    sumRevenueInRange(thisWeekStart, now),
    sumRevenueInRange(lastWeekStart, thisWeekStart),
  ]);

  return { today, yesterday, thisWeek, lastWeek };
}

export async function getAdminDashboardStats() {
  await connectToDatabase();

  const [
    statusAggregation,
    revenue,
    totalProducts,
    totalCustomers,
    lowStockProducts,
    recentOrders,
  ] = await Promise.all([
    Order.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]),
    getRevenueStats(),
    Product.countDocuments({ isActive: true }),
    User.countDocuments({ role: "USER" }),
    Product.find({ isActive: true, stock: { $lte: 5 } })
      .sort({ stock: 1 })
      .select("name stock price category")
      .limit(8)
      .lean(),
    Order.find({})
      .populate("user", "name email")
      .sort({ createdAt: -1 })
      .limit(8)
      .lean(),
  ]);

  const countsByStatus: Record<string, number> = {};
  let totalOrders = 0;
  for (const row of statusAggregation) {
    countsByStatus[String(row._id)] = Number(row.count);
    totalOrders += Number(row.count);
  }

  return {
    orders: {
      total: totalOrders,
      pending: countsByStatus["PENDING"] ?? 0,
      inProgress:
        (countsByStatus["CONFIRMED"] ?? 0) + (countsByStatus["SHIPPED"] ?? 0),
      delivered: countsByStatus["DELIVERED"] ?? 0,
      cancelledOrRejected:
        (countsByStatus["CANCELLED"] ?? 0) + (countsByStatus["REJECTED"] ?? 0),
      returnRequested: countsByStatus["RETURN_REQUESTED"] ?? 0,
    },
    revenue,
    totalProducts,
    totalCustomers,
    lowStockProducts: lowStockProducts.map((p) => ({
      _id: String(p._id),
      name: p.name,
      stock: p.stock,
      price: p.price,
      category: p.category,
    })),
    recentOrders: recentOrders.map((o) => {
      const u = o.user as unknown as { name?: string; email?: string };
      return {
        _id: String(o._id),
        orderNumber: o.orderNumber,
        customerName: u?.name || "Customer",
        customerEmail: u?.email || "",
        total: o.total,
        status: o.status,
        createdAt: new Date(o.createdAt).toISOString(),
      };
    }),
  };
}
