import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const dynamic = "force-dynamic";

export default async function RegisterPage() {
  let isLoggedIn = false;
  try {
    const session = await auth();
    isLoggedIn = Boolean(session?.user);
  } catch {
    isLoggedIn = false;
  }

  if (isLoggedIn) {
    redirect("/");
  }

  return <RegisterForm />;
}
