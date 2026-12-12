"use server";

import { apiRequest, ApiError } from "@/lib/api";
import { requireAuthenticatedUser } from "@/lib/supabase/auth";

export interface Product {
  id: string;
  retailer_id: string;
  name: string;
  sku: string;
  category: string;
  unit: string;
  selling_price: string;
  reorder_level: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  batch_count: number;
  total_quantity: number;
  available_quantity: number;
  expired_quantity: number;
  near_expiry_quantity: number;
  safe_quantity: number;
  low_stock: boolean;
}

export type ExpiryStatus =
  | "EMPTY"
  | "EXPIRED"
  | "NEAR_EXPIRY"
  | "SAFE"
  | "NON_PERISHABLE";

export interface InventoryBatch {
  id: string;
  product_id: string;
  batch_number: string;
  quantity: number;
  cost_price: string;
  received_date: string;
  expiry_date: string | null;
  created_at: string;
  expiry_status: ExpiryStatus;
  days_to_expiry: number | null;
}

export interface StockMovement {
  id: string;
  batch_id: string;
  movement_type: string;
  quantity_change: number;
  reference_id: string | null;
  reason: string;
  created_at: string;
}

export interface ProductInput {
  name: string;
  sku: string;
  category: string;
  unit: string;
  selling_price: string;
  reorder_level: number;
}

export interface BatchInput {
  batch_number: string;
  cost_price: string;
  received_date: string;
  expiry_date: string | null;
}

export interface BatchCreateInput extends BatchInput {
  quantity: number;
}

export interface AdjustmentInput {
  quantity_change: number;
  reason: string;
}

export type ActionResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

async function authenticatedAction<T>(
  operation: (token: string) => Promise<T>
): Promise<ActionResult<T>> {
  const { accessToken } = await requireAuthenticatedUser();

  try {
    return {
      ok: true,
      data: await operation(accessToken),
    };
  } catch (error) {
    return {
      ok: false,
      error:
        error instanceof ApiError
          ? error.message
          : "Unable to connect to the inventory service. Please try again.",
    };
  }
}

async function request<T>(
  token: string,
  endpoint: string,
  method = "GET",
  payload?: object
): Promise<T> {
  const response = await apiRequest<T>(
    `/api/v1${endpoint}`,
    {
      method,
      headers: {
        Authorization: `Bearer ${token}`,
      },
      ...(payload !== undefined
        ? { body: JSON.stringify(payload) }
        : {}),
    }
  );

  return response.data;
}

export async function getInventoryWorkspace(
  productId?: string
) {
  return authenticatedAction(async (token) => {
    const [products, batches] = await Promise.all([
      request<Product[]>(
        token,
        "/products?include_archived=true"
      ),
      productId
        ? request<InventoryBatch[]>(
            token,
            `/products/${encodeURIComponent(productId)}/batches`
          )
        : Promise.resolve([] as InventoryBatch[]),
    ]);

    return { products, batches };
  });
}

export async function getInventoryBatches(
  productId: string
) {
  return authenticatedAction((token) =>
    request<InventoryBatch[]>(
      token,
      `/products/${encodeURIComponent(productId)}/batches`
    )
  );
}

export async function saveInventoryProduct(
  data: ProductInput,
  productId?: string
) {
  return authenticatedAction((token) =>
    request<Product>(
      token,
      productId
        ? `/products/${encodeURIComponent(productId)}`
        : "/products",
      productId ? "PATCH" : "POST",
      data
    )
  );
}

export async function archiveInventoryProduct(
  productId: string
) {
  return authenticatedAction((token) =>
    request<Product>(
      token,
      `/products/${encodeURIComponent(productId)}`,
      "DELETE"
    )
  );
}

export async function createInventoryBatch(
  productId: string,
  data: BatchCreateInput
) {
  return authenticatedAction((token) =>
    request<InventoryBatch>(
      token,
      `/products/${encodeURIComponent(productId)}/batches`,
      "POST",
      data
    )
  );
}

export async function updateInventoryBatch(
  batchId: string,
  data: BatchInput
) {
  return authenticatedAction((token) =>
    request<InventoryBatch>(
      token,
      `/batches/${encodeURIComponent(batchId)}`,
      "PATCH",
      data
    )
  );
}

export async function adjustInventoryBatch(
  batchId: string,
  data: AdjustmentInput
) {
  return authenticatedAction((token) =>
    request<InventoryBatch>(
      token,
      `/batches/${encodeURIComponent(batchId)}/adjustments`,
      "POST",
      data
    )
  );
}

export async function getInventoryMovements(
  batchId: string
) {
  return authenticatedAction((token) =>
    request<StockMovement[]>(
      token,
      `/batches/${encodeURIComponent(batchId)}/movements?limit=100`
    )
  );
}