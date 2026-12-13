from datetime import timedelta
from decimal import Decimal
from uuid import uuid4

import pytest
from pydantic import ValidationError
from sqlalchemy import create_engine, select
from sqlalchemy.orm import Session

from app.db.base import Base
from app.models import InventoryBatch, Product, Sale, StockMovement
from app.schemas.sales import SaleCreate
from app.services.inventory import InventoryError, today_ist
from app.services.sales import create_sale, list_sales


@pytest.fixture
def sales_db():
    # Isolated SQLite database; never writes to the live Supabase database.
    engine = create_engine("sqlite+pysqlite:///:memory:")
    owner = uuid4()
    other = uuid4()

    with engine.begin() as conn:
        # Retailer has PostgreSQL-specific regex constraints.
        # Minimal referenced table is sufficient for these service tests.
        conn.exec_driver_sql("PRAGMA foreign_keys = ON")
        conn.exec_driver_sql("CREATE TABLE retailers (id CHAR(32) PRIMARY KEY)")
        conn.exec_driver_sql(
            "INSERT INTO retailers (id) VALUES (?), (?)",
            (owner.hex, other.hex),
        )

    Base.metadata.create_all(engine, tables=[
        Product.__table__, InventoryBatch.__table__,
        StockMovement.__table__, Sale.__table__,
    ])

    try:
        with Session(engine) as db:
            today = today_ist()
            product = Product(
                retailer_id=owner, name="Milk", sku="MILK-1",
                category="Dairy", unit="pack", selling_price=Decimal("30.00"),
                reorder_level=2,
            )
            db.add(product)
            db.flush()

            for number, quantity, cost, expiry in [
                ("EXPIRED", 10, "12.00", today - timedelta(days=1)),
                ("EARLY", 3, "15.00", today + timedelta(days=1)),
                ("LATER", 5, "18.00", today + timedelta(days=5)),
                ("NO-EXPIRY", 2, "20.00", None),
            ]:
                db.add(InventoryBatch(
                    product_id=product.id, batch_number=number,
                    quantity=quantity, cost_price=Decimal(cost),
                    received_date=today - timedelta(days=2), expiry_date=expiry,
                ))

            db.commit()
            yield db, owner, other, product.id
    finally:
        engine.dispose()


def stock(db):
    return {
        b.batch_number: b.quantity
        for b in db.scalars(select(InventoryBatch))
    }


def test_fefo_sale_and_profit(sales_db):
    db, owner, other, product_id = sales_db
    sale = create_sale(db, owner, SaleCreate(
        product_id=product_id, quantity=4,
    ))

    assert sale.total_revenue == Decimal("120.00")
    assert sale.total_cost == Decimal("63.00")
    assert sale.gross_profit == Decimal("57.00")
    assert stock(db) == {
        "EXPIRED": 10, "EARLY": 0, "LATER": 4, "NO-EXPIRY": 2,
    }

    movements = db.scalars(select(StockMovement)).all()
    assert len(movements) == 2
    assert all(m.movement_type == "SALE" for m in movements)
    assert all(m.reference_id == sale.id for m in movements)
    assert sorted(m.quantity_change for m in movements) == [-3, -1]
    assert len(list_sales(db, owner)) == 1
    assert list_sales(db, other) == []


def test_insufficient_stock_excludes_expired(sales_db):
    db, owner, _, product_id = sales_db
    before = stock(db)

    with pytest.raises(InventoryError) as error:
        create_sale(db, owner, SaleCreate(product_id=product_id, quantity=11))

    assert error.value.code == "INSUFFICIENT_STOCK"
    db.rollback()
    assert stock(db) == before
    assert list_sales(db, owner) == []
    assert db.scalars(select(StockMovement)).all() == []


def test_retailer_cannot_sell_other_retailers_product(sales_db):
    db, _, other, product_id = sales_db

    with pytest.raises(InventoryError) as error:
        create_sale(db, other, SaleCreate(product_id=product_id, quantity=1))

    assert error.value.code == "PRODUCT_NOT_FOUND"
    db.rollback()


def test_price_snapshot_and_discount(sales_db):
    db, owner, _, product_id = sales_db

    sale = create_sale(db, owner, SaleCreate(
        product_id=product_id, quantity=1, unit_price=Decimal("25.00"),
    ))
    product = db.get(Product, product_id)
    product.selling_price = Decimal("40.00")
    product.name = "New name"
    db.commit()

    historical = list_sales(db, owner)[0]
    assert historical.id == sale.id
    assert historical.unit_price == Decimal("25.00")
    assert historical.product_name == "Milk"
    assert historical.gross_profit == Decimal("10.00")


@pytest.mark.parametrize("quantity", [0, -1, 1.5, True])
def test_invalid_quantity(quantity):
    with pytest.raises(ValidationError):
        SaleCreate(product_id=uuid4(), quantity=quantity)
