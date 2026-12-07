import mongoose from "mongoose";
import { connectToDatabase } from "@/lib/mongodb";
import { Cart } from "@/models/Cart";
import { Order } from "@/models/Order";
import { Product } from "@/models/Product";
import { RevenueEntry } from "@/models/RevenueEntry";
import { findTransitionRule } from "@/lib/order-status";
import type { OrderDTO, OrderStatus, UserRole } from "@/types";
import type { CheckoutAddressInput } from "@/lib/validations/order.schema";

export class OrderServiceError extends Error {
  status: number;
  constructor(message: string, status = 400) {
    super(message);
    this.status = status;
  }
}

function serializeOrder(doc: Record<string, unknown>): OrderDTO {
  const rawUser = doc.user as Record<string, unknown> | string;
  const userObj =
    rawUser && typeof rawUser === "object" && "email" in rawUser
      ? {
          _id: String(rawUser._id),
          name: String(rawUser.name ?? ""),
          email: String(rawUser.email ?? ""),
        }
      : String(rawUser ?? "");

  const items = Array.isArray(doc.items)
    ? doc.items.map((item: Record<string, unknown>) => ({
        product: String(item.product),
        name: String(item.name ?? ""),
        image: String(item.image ?? "/images/products/mobile.svg"),
        price: Number(item.price ?? 0),
        variant: String(item.variant ?? "Standard"),
        quantity: Number(item.quantity ?? 1),
      }))
    : [];

  const history = Array.isArray(doc.statusHistory)
    ? doc.statusHistory.map((h: Record<string, unknown>) => ({
        status: h.status as OrderStatus,
        changedBy: String(h.changedBy),
        role: h.role as UserRole,
        note: h.note ? String(h.note) : undefined,
        changedAt: h.changedAt
          ? new Date(String(h.changedAt)).toISOString()
          : new Date().toISOString(),
      }))
    : [];

  const addr = (doc.shippingAddress as Record<string, unknown>) ?? {};

  return {
    _id: String(doc._id),
    orderNumber: String(doc.orderNumber ?? ""),
    user: userObj,
    items,
    shippingAddress: {
      fullName: String(addr.fullName ?? ""),
      phone: String(addr.phone ?? ""),
      addressLine: String(addr.addressLine ?? ""),
      city: String(addr.city ?? ""),
      state: String(addr.state ?? ""),
      pincode: String(addr.pincode ?? ""),
    },
    subtotal: Number(doc.subtotal ?? 0),
    shippingFee: Number(doc.shippingFee ?? 0),
    total: Number(doc.total ?? 0),
    paymentMethod: "COD",
    status: doc.status as OrderStatus,
    statusHistory: history,
    deliveredAt: doc.deliveredAt
      ? new Date(String(doc.deliveredAt)).toISOString()
      : undefined,
    createdAt: doc.createdAt
      ? new Date(String(doc.createdAt)).toISOString()
      : new Date().toISOString(),
  };
}

export async function placeOrderFromUserCart(
  userId: string,
  shippingAddress: CheckoutAddressInput
): Promise<OrderDTO> {
  await connectToDatabase();

  const cart = await Cart.findOne({ user: userId }).lean();
  if (!cart || !cart.items || cart.items.length === 0) {
    throw new OrderServiceError("Your cart is empty.", 400);
  }

  const decremented: Array<{ productId: string; quantity: number }> = [];
  const orderItems: Array<{
    product: mongoose.Types.ObjectId;
    name: string;
    image: string;
    price: number;
    variant: string;
    quantity: number;
  }> = [];

  try {
    let subtotal = 0;

    for (const cartItem of cart.items) {
      const product = await Product.findOneAndUpdate(
        {
          _id: cartItem.product,
          isActive: true,
          stock: { $gte: cartItem.quantity },
        },
        { $inc: { stock: -cartItem.quantity } },
        { new: true }
      );

      if (!product) {
        const existing = await Product.findById(cartItem.product).lean();
        const name = existing?.name || "Selected item";
        throw new OrderServiceError(
          `"${name}" is out of stock or no longer available in the requested quantity.`,
          409
        );
      }

      decremented.push({
        productId: String(product._id),
        quantity: cartItem.quantity,
      });

      subtotal += product.price * cartItem.quantity;
      orderItems.push({
        product: product._id,
        name: product.name,
        image: product.images?.[0] || "/images/products/mobile.svg",
        price: product.price,
        variant: cartItem.variant || "Standard",
        quantity: cartItem.quantity,
      });
    }

    const shippingFee = subtotal >= 50 ? 0 : 5;
    const total = subtotal + shippingFee;
    const orderNumber = `NM-${Date.now().toString().slice(-6)}-${Math.floor(
      100 + Math.random() * 900
    )}`;

    const created = await Order.create({
      orderNumber,
      user: userId,
      items: orderItems,
      shippingAddress,
      subtotal,
      shippingFee,
      total,
      paymentMethod: "COD",
      status: "PENDING",
      statusHistory: [
        {
          status: "PENDING",
          changedBy: userId,
          role: "USER",
          note: "Order placed (Cash on Delivery)",
          changedAt: new Date(),
        },
      ],
    });

    await Cart.findOneAndUpdate({ user: userId }, { $set: { items: [] } });
    return serializeOrder(created.toObject());
  } catch (err) {
    // Roll back stock decrements if any item failed mid-checkout
    for (const dec of decremented) {
      await Product.findByIdAndUpdate(dec.productId, {
        $inc: { stock: dec.quantity },
      });
    }
    throw err;
  }
}

export async function getOrderById(
  orderId: string,
  requesterId: string,
  requesterRole: UserRole
): Promise<OrderDTO | null> {
  if (!mongoose.isValidObjectId(orderId)) return null;
  await connectToDatabase();

  const order = await Order.findById(orderId)
    .populate("user", "name email")
    .lean();

  if (!order) return null;

  const ownerId =
    order.user && typeof order.user === "object" && "_id" in order.user
      ? String(order.user._id)
      : String(order.user);

  if (
    requesterRole !== "ADMIN" &&
    requesterRole !== "MANAGER" &&
    ownerId !== requesterId
  ) {
    return null;
  }

  return serializeOrder(order as unknown as Record<string, unknown>);
}

export async function getUserOrders(userId: string, statusFilter?: string) {
  await connectToDatabase();
  const query: Record<string, unknown> = { user: userId };

  if (statusFilter === "active") {
    query.status = { $in: ["PENDING", "CONFIRMED", "SHIPPED"] };
  } else if (statusFilter === "delivered") {
    query.status = "DELIVERED";
  } else if (statusFilter === "cancelled") {
    query.status = { $in: ["CANCELLED", "REJECTED"] };
  } else if (statusFilter === "returns") {
    query.status = { $in: ["RETURN_REQUESTED", "RETURNED", "RETURN_REJECTED"] };
  }

  const docs = await Order.find(query).sort({ createdAt: -1 }).lean();
  return docs.map((d) => serializeOrder(d as unknown as Record<string, unknown>));
}

export async function getAdminOrders(params: {
  status?: string;
  search?: string;
  page?: number;
  limit?: number;
}) {
  await connectToDatabase();
  const page = Math.max(1, Number(params.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(params.limit) || 10));
  const skip = (page - 1) * limit;

  const query: Record<string, unknown> = {};
  if (params.status && params.status !== "ALL") {
    query.status = params.status;
  }

  if (params.search?.trim()) {
    const regex = new RegExp(params.search.trim(), "i");
    const matchingUsers = await mongoose
      .model("User")
      .find({ email: regex })
      .select("_id")
      .lean();
    const userIds = matchingUsers.map((u) => u._id);

    query.$or = [
      { orderNumber: regex },
      ...(userIds.length > 0 ? [{ user: { $in: userIds } }] : []),
    ];
  }

  const [docs, total] = await Promise.all([
    Order.find(query)
      .populate("user", "name email")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Order.countDocuments(query),
  ]);

  return {
    orders: docs.map((d) =>
      serializeOrder(d as unknown as Record<string, unknown>)
    ),
    total,
    page,
    totalPages: Math.max(1, Math.ceil(total / limit)),
  };
}

export async function transitionOrderStatus(params: {
  orderId: string;
  nextStatus: OrderStatus;
  actorId: string;
  actorRole: UserRole;
  note?: string;
}): Promise<OrderDTO> {
  if (!mongoose.isValidObjectId(params.orderId)) {
    throw new OrderServiceError("Order not found.", 404);
  }

  await connectToDatabase();
  const existing = await Order.findById(params.orderId);
  if (!existing) {
    throw new OrderServiceError("Order not found.", 404);
  }

  if (
    params.actorRole !== "ADMIN" &&
    params.actorRole !== "MANAGER" &&
    String(existing.user) !== params.actorId
  ) {
    throw new OrderServiceError("You do not have permission for this order.", 403);
  }

  const rule = findTransitionRule(
    existing.status as OrderStatus,
    params.nextStatus,
    params.actorRole,
    existing.deliveredAt
  );

  if (!rule) {
    throw new OrderServiceError(
      `Invalid status transition from ${existing.status} to ${params.nextStatus}.`,
      409
    );
  }

  const cleanNote = params.note?.trim() ?? "";
  if (rule.requiresNote && cleanNote.length < 3) {
    throw new OrderServiceError(
      "Please provide a short reason (at least 3 characters).",
      400
    );
  }

  const updateFields: Record<string, unknown> = {
    status: params.nextStatus,
  };
  if (params.nextStatus === "DELIVERED") {
    updateFields.deliveredAt = new Date();
  }

  const updated = await Order.findOneAndUpdate(
    { _id: existing._id, status: existing.status },
    {
      $set: updateFields,
      $push: {
        statusHistory: {
          status: params.nextStatus,
          changedBy: params.actorId,
          role: params.actorRole,
          note: cleanNote || undefined,
          changedAt: new Date(),
        },
      },
    },
    { new: true }
  ).lean();

  if (!updated) {
    throw new OrderServiceError(
      "Order status was modified by another request. Please refresh.",
      409
    );
  }

  // Restore stock when cancelled, rejected, or returned
  if (
    params.nextStatus === "CANCELLED" ||
    params.nextStatus === "REJECTED" ||
    params.nextStatus === "RETURNED"
  ) {
    for (const item of existing.items) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: item.quantity },
      });
    }
  }

  // Record revenue ledger entries
  if (params.nextStatus === "DELIVERED") {
    await RevenueEntry.create({
      order: existing._id,
      type: "SALE",
      amount: existing.total,
      createdAt: new Date(),
    });
  } else if (params.nextStatus === "RETURNED") {
    await RevenueEntry.create({
      order: existing._id,
      type: "REFUND",
      amount: -existing.total,
      createdAt: new Date(),
    });
  }

  return serializeOrder(updated as unknown as Record<string, unknown>);
}
