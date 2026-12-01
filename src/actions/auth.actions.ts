"use server";

import bcrypt from "bcryptjs";
import { connectToDatabase } from "@/lib/mongodb";
import { User } from "@/models/User";
import { registerSchema } from "@/lib/validations/auth.schema";
import type { ActionResult } from "@/types";

export async function registerUserAction(
  _prevState: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const raw = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? ""),
    confirmPassword: String(formData.get("confirmPassword") ?? ""),
  };

  const parsed = registerSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      message: "Please fix the errors below.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    await connectToDatabase();
    const existing = await User.findOne({ email: parsed.data.email.toLowerCase() });
    if (existing) {
      return {
        success: false,
        message: "An account with this email already exists.",
        fieldErrors: { email: ["Email is already registered"] },
      };
    }

    const hashedPassword = await bcrypt.hash(parsed.data.password, 10);
    await User.create({
      name: parsed.data.name,
      email: parsed.data.email.toLowerCase(),
      password: hashedPassword,
      role: "USER",
    });

    return {
      success: true,
      message: "Account created! You can now log in.",
    };
  } catch {
    return {
      success: false,
      message: "Unable to create account right now. Please try again.",
    };
  }
}
