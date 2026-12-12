
import type { Metadata } from "next";

import { AuthLayout } from "@/components/auth/auth-layout";
import { SignupForm } from "@/components/auth/signup-form";

export const metadata: Metadata = {
  title: "Create Account",
  description:
    "Create your StockRescue AI retailer account and start managing your inventory smarter.",
};

export default function SignupPage() {
  return (
    <AuthLayout
      title="Start your journey"
      description="Create your account and take the first step towards smarter, sustainable retail."
    >
      <SignupForm />
    </AuthLayout>
  );
}