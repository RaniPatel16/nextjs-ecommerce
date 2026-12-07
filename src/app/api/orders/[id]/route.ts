import { NextResponse } from "next/server";
import { AuthError, requireUser } from "@/lib/auth-helpers";
import {
  getOrderById,
  OrderServiceError,
  transitionOrderStatus,
} from "@/lib/services/order.service";
import { orderStatusUpdateSchema } from "@/lib/validations/order.schema";

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const user = await requireUser();
    const { id } = await context.params;
    const order = await getOrderById(id, user.id, user.role);

    if (!order) {
      return NextResponse.json({ message: "Order not found" }, { status: 404 });
    }

    return NextResponse.json({ order }, { status: 200 });
  } catch (err) {
    if (err instanceof AuthError) {
      return NextResponse.json({ message: err.message }, { status: err.status });
    }
    return NextResponse.json(
      { message: "Failed to load order" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const user = await requireUser();
    const { id } = await context.params;

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ message: "Malformed JSON body" }, { status: 400 });
    }

    const parsed = orderStatusUpdateSchema.safeParse({
      ...(typeof body === "object" && body !== null ? body : {}),
      orderId: id,
    });

    if (!parsed.success) {
      return NextResponse.json(
        {
          message: "Validation failed",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const updated = await transitionOrderStatus({
      orderId: id,
      nextStatus: parsed.data.nextStatus,
      actorId: user.id,
      actorRole: user.role,
      note: parsed.data.note,
    });

    return NextResponse.json({ order: updated }, { status: 200 });
  } catch (err) {
    if (err instanceof AuthError || err instanceof OrderServiceError) {
      return NextResponse.json({ message: err.message }, { status: err.status });
    }
    return NextResponse.json(
      { message: "Failed to update order status" },
      { status: 500 }
    );
  }
}
