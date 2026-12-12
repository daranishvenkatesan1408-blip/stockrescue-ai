
import type { Metadata } from "next";

import { AuthLayout } from "@/components/auth/auth-layout";
import { OnboardingForm } from "@/components/retailer/onboarding-form";
import { requireNewRetailer } from "@/lib/supabase/auth";

export const metadata: Metadata = {
  title: "Set Up Your Store",
  description:
    "Complete your retailer profile to start using StockRescue AI.",
};

export default async function OnboardingPage() {
  const { user } = await requireNewRetailer();

  return (
    <AuthLayout
      title="Let's set up your store"
      description="Tell us a little about your business to personalize your retail workspace."
    >
      <OnboardingForm email={user.email ?? ""} />
    </AuthLayout>
  );
}