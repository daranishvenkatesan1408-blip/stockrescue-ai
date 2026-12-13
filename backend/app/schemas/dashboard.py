from datetime import date
from decimal import Decimal
from uuid import UUID

from pydantic import BaseModel


class InventoryMetrics(BaseModel):
    total_products: int
    total_quantity: int
    available_quantity: int
    expired_quantity: int
    near_expiry_quantity: int
    low_stock_products: int
    available_stock_cost: Decimal
    near_expiry_stock_cost: Decimal
    expired_stock_cost: Decimal


class SalesMetrics(BaseModel):
    transactions: int = 0
    units_sold: int = 0
    revenue: Decimal = Decimal("0.00")
    gross_profit: Decimal = Decimal("0.00")


class DailySales(SalesMetrics):
    date: date


class ExpiryAlert(BaseModel):
    product_id: UUID
    product_name: str
    batch_id: UUID
    batch_number: str
    expiry_date: date
    days_to_expiry: int
    quantity: int
    status: str


class DemandForecast(BaseModel):
    product_id: UUID
    product_name: str
    product_sku: str
    available_quantity: int
    units_sold_last_7_days: int
    average_daily_units: Decimal
    estimated_next_7_days: int
    has_recent_sales: bool


class RestockRecommendation(BaseModel):
    product_id: UUID
    product_name: str
    product_sku: str
    available_quantity: int
    reorder_level: int
    estimated_next_7_days: int
    suggested_restock_quantity: int
    reason: str


class DiscountRecommendation(BaseModel):
    product_id: UUID
    product_name: str
    batch_id: UUID
    batch_number: str
    days_to_expiry: int
    batch_quantity: int
    current_price: Decimal
    suggested_price: Decimal
    discount_percent: Decimal
    reason: str


class DashboardRead(BaseModel):
    as_of: date
    currency: str = "INR"
    inventory: InventoryMetrics
    today_sales: SalesMetrics
    last_7_days_sales: SalesMetrics
    sales_trend: list[DailySales]
    expiry_alerts: list[ExpiryAlert]
    demand_forecasts: list[DemandForecast]
    restock_recommendations: list[RestockRecommendation]
    discount_recommendations: list[DiscountRecommendation]
