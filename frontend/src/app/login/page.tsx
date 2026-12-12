
import type { Metadata } from "next";

import { AuthLayout } from "@/components/auth/auth-layout";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Sign In",
  description:
    "Sign in to your StockRescue AI retailer workspace.",
};

export default function LoginPage() {
  return (
    <AuthLayout
      title="Welcome back!"
      description="Sign in to your workspace and take control of your inventory."
    >
      <LoginForm />
    </AuthLayout>
  );
}
