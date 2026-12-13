import type { Product } from "@/app/dashboard/inventory/actions";

export interface Sale {
  id: string;
  retailer_id: string;
  product_id: string;
  product_name: string;
  product_sku: string;
  quantity: number;
  unit_price: string;
  total_revenue: string;
  total_cost: string;
  gross_profit: string;
  sold_at: string;
}

export interface SaleInput {
  product_id: string;
  quantity: number;
  unit_price?: string;
}

export interface SalesWorkspaceData {
  products: Product[];
  sales: Sale[];
}

export interface SalesMetrics {
  transactions: number;
  units_sold: number;
  revenue: string;
  gross_profit: string;
}

export interface DailySales extends SalesMetrics {
  date: string;
}

export interface DashboardSummary {
  as_of: string;
  currency: string;
  inventory: {
    total_products: number;
    total_quantity: number;
    available_quantity: number;
    expired_quantity: number;
    near_expiry_quantity: number;
    low_stock_products: number;
    available_stock_cost: string;
    near_expiry_stock_cost: string;
    expired_stock_cost: string;
  };
  today_sales: SalesMetrics;
  last_7_days_sales: SalesMetrics;
  sales_trend: DailySales[];
  expiry_alerts: {
    product_id: string;
    product_name: string;
    batch_id: string;
    batch_number: string;
    expiry_date: string;
    days_to_expiry: number;
    quantity: number;
    status: "EXPIRED" | "NEAR_EXPIRY";
  }[];
  demand_forecasts: {
    product_id: string;
    product_name: string;
    product_sku: string;
    available_quantity: number;
    units_sold_last_7_days: number;
    average_daily_units: string;
    estimated_next_7_days: number;
    has_recent_sales: boolean;
  }[];
  restock_recommendations: {
    product_id: string;
    product_name: string;
    product_sku: string;
    available_quantity: number;
    reorder_level: number;
    estimated_next_7_days: number;
    suggested_restock_quantity: number;
    reason: string;
  }[];
  discount_recommendations: {
    product_id: string;
    product_name: string;
    batch_id: string;
    batch_number: string;
    days_to_expiry: number;
    batch_quantity: number;
    current_price: string;
    suggested_price: string;
    discount_percent: string;
    reason: string;
  }[];
}

export interface DashboardWorkspaceData {
  summary: DashboardSummary;
  recentSales: Sale[];
}

export type CommerceResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string; uncertain?: boolean };

export const formatMoney = (value: string | number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(value));

export const formatQuantity = (value: number) =>
  new Intl.NumberFormat("en-IN").format(value);

export const formatDay = (value: string) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    timeZone: "Asia/Kolkata",
  }).format(new Date(value + "T00:00:00+05:30"));

export const formatDate = (value: string) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(new Date(value + "T00:00:00+05:30"));

export const formatTimestamp = (value: string) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  }).format(new Date(value));
