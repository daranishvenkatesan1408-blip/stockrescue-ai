from datetime import timedelta
from decimal import Decimal

from app.models import Product, Sale
from app.schemas.sales import SaleCreate
from app.services.dashboard import get_dashboard, utc_midnight
from app.services.inventory import today_ist
from app.services.sales import create_sale
from tests.test_sales import sales_db  # noqa: F401


def test_inventory_and_discount_recommendation(sales_db):
    db, owner, _, product_id = sales_db
    dashboard = get_dashboard(db, owner)
    inventory = dashboard.inventory

    assert inventory.total_products == 1
    assert inventory.total_quantity == 20
    assert inventory.available_quantity == 10
    assert inventory.expired_quantity == 10
    assert inventory.near_expiry_quantity == 8
    assert inventory.available_stock_cost == Decimal("175.00")
    assert inventory.near_expiry_stock_cost == Decimal("135.00")
    assert inventory.expired_stock_cost == Decimal("120.00")
    assert inventory.low_stock_products == 0

    assert len(dashboard.expiry_alerts) == 3
    assert dashboard.expiry_alerts[0].status == "EXPIRED"

    discount = dashboard.discount_recommendations[0]
    assert discount.product_id == product_id
    assert discount.batch_number == "EARLY"
    assert discount.batch_quantity == 3
    assert discount.suggested_price == Decimal("21.00")
    assert discount.discount_percent == Decimal("30.00")

    forecast = dashboard.demand_forecasts[0]
    assert not forecast.has_recent_sales
    assert forecast.estimated_next_7_days == 0


def test_sales_forecast_and_restock(sales_db):
    db, owner, _, product_id = sales_db
    create_sale(db, owner, SaleCreate(product_id=product_id, quantity=8))

    dashboard = get_dashboard(db, owner)

    assert dashboard.today_sales.transactions == 1
    assert dashboard.today_sales.units_sold == 8
    assert dashboard.today_sales.revenue == Decimal("240.00")
    assert dashboard.today_sales.gross_profit == Decimal("105.00")
    assert dashboard.last_7_days_sales.units_sold == 8
    assert dashboard.inventory.available_quantity == 2
    assert dashboard.inventory.low_stock_products == 1
    assert len(dashboard.sales_trend) == 7
    assert dashboard.sales_trend[-1].units_sold == 8

    forecast = dashboard.demand_forecasts[0]
    assert forecast.has_recent_sales
    assert forecast.units_sold_last_7_days == 8
    assert forecast.average_daily_units == Decimal("1.14")
    assert forecast.estimated_next_7_days == 8

    restock = dashboard.restock_recommendations[0]
    assert restock.suggested_restock_quantity == 6
    assert dashboard.discount_recommendations == []


def test_retailer_isolation_and_empty_dashboard(sales_db):
    db, owner, other, product_id = sales_db
    create_sale(db, owner, SaleCreate(product_id=product_id, quantity=1))
    dashboard = get_dashboard(db, other)

    assert dashboard.inventory.total_products == 0
    assert dashboard.today_sales.transactions == 0
    assert dashboard.last_7_days_sales.revenue == Decimal("0.00")
    assert len(dashboard.sales_trend) == 7
    assert all(day.units_sold == 0 for day in dashboard.sales_trend)
    assert dashboard.expiry_alerts == []
    assert dashboard.demand_forecasts == []
    assert dashboard.discount_recommendations == []
    assert dashboard.restock_recommendations == []


def test_discount_respects_cost_floor(sales_db):
    db, owner, _, product_id = sales_db
    product = db.get(Product, product_id)
    product.selling_price = Decimal("16.00")
    db.commit()

    discount = get_dashboard(db, owner).discount_recommendations[0]
    assert discount.suggested_price == Decimal("15.00")
    assert discount.discount_percent == Decimal("6.25")

    product.selling_price = Decimal("15.00")
    db.commit()
    assert get_dashboard(db, owner).discount_recommendations == []


def test_older_sales_excluded_from_recent_metrics(sales_db):
    db, owner, _, product_id = sales_db
    sale_read = create_sale(
        db, owner, SaleCreate(product_id=product_id, quantity=1),
    )
    sale = db.get(Sale, sale_read.id)
    sale.sold_at = utc_midnight(today_ist() - timedelta(days=7))
    db.commit()

    dashboard = get_dashboard(db, owner)

    assert dashboard.today_sales.transactions == 0
    assert dashboard.last_7_days_sales.transactions == 0
    assert dashboard.demand_forecasts[0].estimated_next_7_days == 0
    assert dashboard.inventory.available_quantity == 9


def test_first_day_of_window_included(sales_db):
    db, owner, _, product_id = sales_db
    sale_read = create_sale(
        db, owner, SaleCreate(product_id=product_id, quantity=1),
    )
    sale = db.get(Sale, sale_read.id)
    first_day = today_ist() - timedelta(days=6)
    sale.sold_at = utc_midnight(first_day)
    db.commit()

    dashboard = get_dashboard(db, owner)

    assert dashboard.today_sales.transactions == 0
    assert dashboard.last_7_days_sales.transactions == 1
    assert dashboard.sales_trend[0].date == first_day
    assert dashboard.sales_trend[0].units_sold == 1
