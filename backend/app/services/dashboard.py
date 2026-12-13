from collections import defaultdict
from datetime import datetime, time, timedelta, timezone
from decimal import Decimal, ROUND_HALF_UP
from uuid import UUID

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.inventory_batch import InventoryBatch
from app.models.product import Product
from app.models.sale import Sale
from app.schemas.dashboard import (
    DailySales, DashboardRead, DemandForecast,
    DiscountRecommendation, ExpiryAlert, InventoryMetrics,
    RestockRecommendation, SalesMetrics,
)
from app.services.inventory import IST, NEAR_EXPIRY_DAYS, today_ist


ZERO = Decimal("0.00")
CENT = Decimal("0.01")
FORECAST_DAYS = 7


def local_sale_date(sold_at: datetime):
    # PostgreSQL returns timezone-aware timestamps. SQLite's test
    # database returns naive UTC timestamps.
    if sold_at.tzinfo is None:
        sold_at = sold_at.replace(tzinfo=timezone.utc)

    return sold_at.astimezone(IST).date()


def utc_midnight(day):
    return datetime.combine(day, time.min, tzinfo=IST).astimezone(timezone.utc)


def summarize_sales(sales: list[Sale]) -> SalesMetrics:
    return SalesMetrics(
        transactions=len(sales),
        units_sold=sum(sale.quantity for sale in sales),
        revenue=sum((sale.total_revenue for sale in sales), ZERO),
        gross_profit=sum(
            (sale.total_revenue - sale.total_cost for sale in sales),
            ZERO,
        ),
    )


def discount_for(product: Product, batch: InventoryBatch, today):
    # A discount applies only to the next eligible FEFO batch.
    if batch.expiry_date is None:
        return None

    days = (batch.expiry_date - today).days

    if days < 0 or days > NEAR_EXPIRY_DAYS:
        return None

    price = product.selling_price
    cost = batch.cost_price

    if price <= cost:
        return None

    target_percent = 30 if days <= 1 else 20 if days <= 3 else 10

    discounted = (
        price * (Decimal(100 - target_percent) / Decimal(100))
    ).quantize(CENT, rounding=ROUND_HALF_UP)

    # Never suggest a price below the cost of this batch.
    suggested = max(cost, discounted)

    if suggested >= price:
        return None

    effective_discount = (
        (price - suggested) / price * Decimal(100)
    ).quantize(CENT, rounding=ROUND_HALF_UP)

    return DiscountRecommendation(
        product_id=product.id,
        product_name=product.name,
        batch_id=batch.id,
        batch_number=batch.batch_number,
        days_to_expiry=days,
        batch_quantity=batch.quantity,
        current_price=price,
        suggested_price=suggested,
        discount_percent=effective_discount,
        reason=(
            "Near-expiry FEFO batch. Suggested price stays at or above "
            "the batch cost floor. Applies only to this batch quantity."
        ),
    )


def get_dashboard(db: Session, retailer_id: UUID) -> DashboardRead:
    today = today_ist()
    start_date = today - timedelta(days=FORECAST_DAYS - 1)

    products = list(db.scalars(
        select(Product)
        .where(
            Product.retailer_id == retailer_id,
            Product.is_active.is_(True),
        )
        .order_by(Product.name, Product.id)
    ).all())

    batches = list(db.scalars(
        select(InventoryBatch)
        .join(Product, Product.id == InventoryBatch.product_id)
        .where(
            Product.retailer_id == retailer_id,
            Product.is_active.is_(True),
            InventoryBatch.quantity > 0,
        )
        .order_by(
            InventoryBatch.expiry_date.asc().nulls_last(),
            InventoryBatch.received_date.asc(),
            InventoryBatch.created_at.asc(),
            InventoryBatch.id.asc(),
        )
    ).all())

    recent_sales = list(db.scalars(
        select(Sale)
        .where(
            Sale.retailer_id == retailer_id,
            Sale.sold_at >= utc_midnight(start_date),
            Sale.sold_at < utc_midnight(today + timedelta(days=1)),
        )
    ).all())

    sales_by_date = defaultdict(list)
    sales_by_product = defaultdict(int)

    for sale in recent_sales:
        sales_by_date[local_sale_date(sale.sold_at)].append(sale)
        sales_by_product[sale.product_id] += sale.quantity

    trend = []

    for index in range(FORECAST_DAYS):
        day = start_date + timedelta(days=index)
        daily = summarize_sales(sales_by_date[day])
        trend.append(DailySales(date=day, **daily.model_dump()))

    batches_by_product = defaultdict(list)

    for batch in batches:
        batches_by_product[batch.product_id].append(batch)

    inventory = InventoryMetrics(
        total_products=len(products),
        total_quantity=0,
        available_quantity=0,
        expired_quantity=0,
        near_expiry_quantity=0,
        low_stock_products=0,
        available_stock_cost=ZERO,
        near_expiry_stock_cost=ZERO,
        expired_stock_cost=ZERO,
    )

    alerts = []
    forecasts = []
    restocks = []
    discounts = []

    for product in products:
        available = 0
        first_eligible_batch = None

        for batch in batches_by_product[product.id]:
            quantity = batch.quantity
            value = batch.cost_price * quantity
            expiry = batch.expiry_date
            days = (expiry - today).days if expiry is not None else None

            inventory.total_quantity += quantity

            if days is not None and days < 0:
                inventory.expired_quantity += quantity
                inventory.expired_stock_cost += value
                status = "EXPIRED"
            else:
                available += quantity
                inventory.available_quantity += quantity
                inventory.available_stock_cost += value

                if first_eligible_batch is None:
                    first_eligible_batch = batch

                if days is not None and days <= NEAR_EXPIRY_DAYS:
                    inventory.near_expiry_quantity += quantity
                    inventory.near_expiry_stock_cost += value
                    status = "NEAR_EXPIRY"
                else:
                    continue

            alerts.append(ExpiryAlert(
                product_id=product.id,
                product_name=product.name,
                batch_id=batch.id,
                batch_number=batch.batch_number,
                expiry_date=expiry,
                days_to_expiry=days,
                quantity=quantity,
                status=status,
            ))

        low_stock = available <= product.reorder_level

        if low_stock:
            inventory.low_stock_products += 1

        units = sales_by_product[product.id]

        # Naive baseline: the next seven days repeat the observed
        # last seven calendar days including today and zero-sale days.
        estimate = units
        average = (Decimal(units) / Decimal(FORECAST_DAYS)).quantize(
            CENT, rounding=ROUND_HALF_UP,
        )

        forecasts.append(DemandForecast(
            product_id=product.id,
            product_name=product.name,
            product_sku=product.sku,
            available_quantity=available,
            units_sold_last_7_days=units,
            average_daily_units=average,
            estimated_next_7_days=estimate,
            has_recent_sales=units > 0,
        ))

        if low_stock or available < estimate:
            target = max(1, product.reorder_level * 2, estimate)
            suggested = max(1, target - available)
            reason = (
                "Available stock is at or below the reorder level."
                if low_stock
                else "Recent seven-day sales exceed available stock."
            )

            restocks.append(RestockRecommendation(
                product_id=product.id,
                product_name=product.name,
                product_sku=product.sku,
                available_quantity=available,
                reorder_level=product.reorder_level,
                estimated_next_7_days=estimate,
                suggested_restock_quantity=suggested,
                reason=reason,
            ))

        if first_eligible_batch is not None:
            discount = discount_for(product, first_eligible_batch, today)

            if discount is not None:
                discounts.append(discount)

    alerts.sort(key=lambda item: (
        item.days_to_expiry, item.product_name, item.batch_number,
    ))
    restocks.sort(key=lambda item: (
        -item.suggested_restock_quantity, item.product_name,
    ))
    discounts.sort(key=lambda item: (
        item.days_to_expiry, item.product_name,
    ))

    return DashboardRead(
        as_of=today,
        inventory=inventory,
        today_sales=summarize_sales(sales_by_date[today]),
        last_7_days_sales=summarize_sales(recent_sales),
        sales_trend=trend,
        expiry_alerts=alerts,
        demand_forecasts=forecasts,
        restock_recommendations=restocks,
        discount_recommendations=discounts,
    )
