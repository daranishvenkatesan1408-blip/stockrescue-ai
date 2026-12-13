from decimal import Decimal
from uuid import UUID

from sqlalchemy import or_, select
from sqlalchemy.orm import Session

from app.models.inventory_batch import InventoryBatch
from app.models.sale import Sale
from app.models.stock_movement import StockMovement
from app.schemas.sales import SaleCreate, SaleRead
from app.services.inventory import (
    InventoryError, owned_product, require_active, today_ist,
)


def create_sale(
    db: Session, retailer_id: UUID, data: SaleCreate,
) -> SaleRead:
    # Use the same product-first locking protocol as inventory.py.
    product = owned_product(db, retailer_id, data.product_id, lock=True)
    require_active(product)
    today = today_ist()

    statement = (
        select(InventoryBatch)
        .where(
            InventoryBatch.product_id == product.id,
            InventoryBatch.quantity > 0,
            or_(
                InventoryBatch.expiry_date.is_(None),
                InventoryBatch.expiry_date >= today,
            ),
        )
        .order_by(
            InventoryBatch.expiry_date.asc().nulls_last(),
            InventoryBatch.received_date.asc(),
            InventoryBatch.created_at.asc(),
            InventoryBatch.id.asc(),
        )
        .with_for_update()
    )

    batches = list(db.scalars(statement).all())
    available = sum(batch.quantity for batch in batches)

    if available < data.quantity:
        raise InventoryError(
            409, "INSUFFICIENT_STOCK",
            f"Only {available} non-expired units are available.",
        )

    remaining = data.quantity
    total_cost = Decimal("0.00")
    allocations = []

    for batch in batches:
        if remaining == 0:
            break

        allocated = min(remaining, batch.quantity)
        total_cost += batch.cost_price * allocated
        allocations.append((batch, allocated))
        remaining -= allocated

    unit_price = (
        product.selling_price if data.unit_price is None else data.unit_price
    )

    sale = Sale(
        retailer_id=retailer_id,
        product_id=product.id,
        product_name=product.name,
        product_sku=product.sku,
        quantity=data.quantity,
        unit_price=unit_price,
        total_revenue=unit_price * data.quantity,
        total_cost=total_cost,
    )

    db.add(sale)
    db.flush()

    for batch, allocated in allocations:
        batch.quantity -= allocated

        db.add(StockMovement(
            batch_id=batch.id,
            movement_type="SALE",
            quantity_change=-allocated,
            reference_id=sale.id,
            reason="Stock deducted through FEFO sale",
        ))

    db.flush()
    db.refresh(sale)
    result = SaleRead.model_validate(sale)

    # One transaction for sale, stock deduction and movement history.
    db.commit()

    return result


def list_sales(
    db: Session, retailer_id: UUID, limit: int = 100, offset: int = 0,
) -> list[SaleRead]:
    statement = (
        select(Sale)
        .where(Sale.retailer_id == retailer_id)
        .order_by(Sale.sold_at.desc(), Sale.id.desc())
        .limit(limit)
        .offset(offset)
    )

    return [
        SaleRead.model_validate(sale)
        for sale in db.scalars(statement).all()
    ]
