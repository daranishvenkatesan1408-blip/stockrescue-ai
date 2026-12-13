"use server";

import { revalidatePath } from "next/cache";

import { apiRequest, ApiError } from "@/lib/api";
import { requireAuthenticatedUser } from "@/lib/supabase/auth";
import type { Product } from "@/app/dashboard/inventory/actions";
import type {
  CommerceResult,
  DashboardSummary,
  DashboardWorkspaceData,
  Sale,
  SaleInput,
  SalesWorkspaceData,
} from "@/lib/commerce";

async function request<T>(
  token: string,
  path: string,
  method = "GET",
  payload?: object
): Promise<T> {
  const response = await apiRequest<T>(`/api/v1${path}`, {
    method,
    headers: { Authorization: `Bearer ${token}` },
    ...(payload !== undefined ? { body: JSON.stringify(payload) } : {}),
  });

  return response.data;
}

async function authenticatedAction<T>(
  operation: (token: string) => Promise<T>
): Promise<CommerceResult<T>> {
  const { accessToken } = await requireAuthenticatedUser();

  try {
    return { ok: true, data: await operation(accessToken) };
  } catch (error) {
    return {
      ok: false,
      error:
        error instanceof ApiError
          ? error.message
          : "Could not reach StockRescue AI. Please refresh and try again.",
      uncertain: !(error instanceof ApiError) || error.status === 0 || error.status >= 500,
    };
  }
}

export async function getSalesWorkspace(): Promise<CommerceResult<SalesWorkspaceData>> {
  return authenticatedAction(async (token) => {
    const [products, sales] = await Promise.all([
      request<Product[]>(token, "/products?include_archived=false"),
      request<Sale[]>(token, "/sales?limit=100"),
    ]);

    return { products: products.filter((product) => product.is_active), sales };
  });
}

export async function getDashboardWorkspace(): Promise<CommerceResult<DashboardWorkspaceData>> {
  return authenticatedAction(async (token) => {
    const [summary, recentSales] = await Promise.all([
      request<DashboardSummary>(token, "/dashboard/summary"),
      request<Sale[]>(token, "/sales?limit=5"),
    ]);

    return { summary, recentSales };
  });
}

export async function recordSale(data: SaleInput): Promise<CommerceResult<Sale>> {
  const result = await authenticatedAction((token) =>
    request<Sale>(token, "/sales", "POST", data)
  );

  if (result.ok) {
    revalidatePath("/dashboard");
    revalidatePath("/dashboard/inventory");
  }

  return result;
}
