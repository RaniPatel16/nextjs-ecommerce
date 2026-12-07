"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { AuthError, requireAdmin } from "@/lib/auth-helpers";
import { connectToDatabase } from "@/lib/mongodb";
import { User } from "@/models/User";
import type { ActionResult, UserRole } from "@/types";

const updateUserSchema = z.object({
  userId: z.string().min(1),
  role: z.enum(["USER", "MANAGER", "ADMIN"]),
  isBlocked: z.boolean(),
});

export async function updateUserAccessAction(params: {
  userId: string;
  role: UserRole;
  isBlocked: boolean;
}): Promise<ActionResult> {
  const parsed = updateUserSchema.safeParse(params);
  if (!parsed.success) {
    return { success: false, message: "Invalid user update parameters." };
  }

  try {
    const admin = await requireAdmin();
    if (parsed.data.userId === admin.id) {
      return {
        success: false,
        message: "You cannot change your own role or block your own account.",
      };
    }

    await connectToDatabase();
    const updated = await User.findByIdAndUpdate(
      parsed.data.userId,
      { role: parsed.data.role, isBlocked: parsed.data.isBlocked },
      { new: true }
    );

    if (!updated) {
      return { success: false, message: "User not found." };
    }

    revalidatePath("/admin/users");
    return {
      success: true,
      message: `Updated ${updated.email} (${updated.role}${
        updated.isBlocked ? ", Blocked" : ""
      }).`,
    };
  } catch (err) {
    if (err instanceof AuthError) {
      return { success: false, message: err.message };
    }
    return { success: false, message: "Unable to update user access." };
  }
}
