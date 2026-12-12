from collections import defaultdict
from datetime import date, datetime, timedelta, timezone
from uuid import UUID

from sqlalchemy import or_, select
from sqlalchemy.orm import Session

from app.models.product import Product
from app.models.inventory_batch import InventoryBatch
from app.models.stock_movement import StockMovement
from app.schemas.inventory import (
    MAX_QUANTITY,
    BatchCreate,
    BatchRead,
    BatchUpdate,
    ProductCreate,
    ProductRead,
    ProductUpdate,
    StockAdjustment,
    StockMovementRead,
)


NEAR_EXPIRY_DAYS = 7
IST = timezone(timedelta(hours=5, minutes=30))


class InventoryError(Exception):
    def __init__(
        self,
        status_code: int,
        code: str,
        message: str,
    ):
        super().__init__(message)
        self.status_code = status_code
        self.code = code
        self.message = message


def today_ist() -> date:
    return datetime.now(IST).date()


def expiry_status(
    expiry_date: date | None,
    quantity: int,
    today: date,
) -> str:
    if quantity == 0:
        return "EMPTY"

    if expiry_date is None:
        return "NON_PERISHABLE"

    days = (expiry_date - today).days

    if days < 0:
        return "EXPIRED"

    if days <= NEAR_EXPIRY_DAYS:
        return "NEAR_EXPIRY"

    return "SAFE"


def require_active(product: Product) -> None:
    if not product.is_active:
        raise InventoryError(
            409,
            "PRODUCT_ARCHIVED",
            "Archived products cannot be modified.",
        )


def owned_product(
    db: Session,
    retailer_id: UUID,
    product_id: UUID,
    *,
    lock: bool = False,
) -> Product:
    statement = select(Product).where(
        Product.id == product_id,
        Product.retailer_id == retailer_id,
    )

    if lock:
        statement = statement.with_for_update()

    product = db.execute(statement).scalar_one_or_none()

    if product is None:
        raise InventoryError(
            404,
            "PRODUCT_NOT_FOUND",
            "Product not found.",
        )

    return product


def owned_batch(
    db: Session,
    retailer_id: UUID,
    batch_id: UUID,
    *,
    lock: bool = False,
) -> InventoryBatch:
    statement = (
        select(InventoryBatch)
        .join(
            Product,
            Product.id == InventoryBatch.product_id,
        )
        .where(
            InventoryBatch.id == batch_id,
            Product.retailer_id == retailer_id,
        )
    )

    if lock:
        # Always lock product first to serialize inventory
        # changes and product archival.
        product_statement = (
            select(Product)
            .join(
                InventoryBatch,
                InventoryBatch.product_id == Product.id,
            )
            .where(
                InventoryBatch.id == batch_id,
                Product.retailer_id == retailer_id,
            )
            .with_for_update(of=Product)
        )

        product = db.execute(
            product_statement
        ).scalar_one_or_none()

        if product is None:
            raise InventoryError(
                404,
                "BATCH_NOT_FOUND",
                "Inventory batch not found.",
            )

        require_active(product)

        statement = statement.with_for_update(
            of=InventoryBatch
        )

    batch = db.execute(statement).scalar_one_or_none()

    if batch is None:
        raise InventoryError(
            404,
            "BATCH_NOT_FOUND",
            "Inventory batch not found.",
        )

    return batch


def product_summaries(
    db: Session,
    retailer_id: UUID,
    products: list[Product],
) -> list[ProductRead]:
    if not products:
        return []

    today = today_ist()
    product_ids = [product.id for product in products]

    rows = db.execute(
        select(
            InventoryBatch.product_id,
            InventoryBatch.quantity,
            InventoryBatch.expiry_date,
        )
        .join(
            Product,
            Product.id == InventoryBatch.product_id,
        )
        .where(
            Product.retailer_id == retailer_id,
            InventoryBatch.product_id.in_(product_ids),
        )
    ).all()

    grouped = defaultdict(list)

    for product_id, quantity, expiry in rows:
        grouped[product_id].append((quantity, expiry))

    results = []

    for product in products:
        batches = grouped[product.id]

        total = 0
        expired = 0
        near_expiry = 0
        safe = 0

        for quantity, expiry in batches:
            total += quantity

            status = expiry_status(
                expiry,
                quantity,
                today,
            )

            if status == "EXPIRED":
                expired += quantity

            elif status == "NEAR_EXPIRY":
                near_expiry += quantity

            elif status in ("SAFE", "NON_PERISHABLE"):
                safe += quantity

        available = total - expired

        result = ProductRead.model_validate(product)

        results.append(
            result.model_copy(
                update={
                    "batch_count": len(batches),
                    "total_quantity": total,
                    "available_quantity": available,
                    "expired_quantity": expired,
                    "near_expiry_quantity": near_expiry,
                    "safe_quantity": safe,
                    "low_stock": (
                        available <= product.reorder_level
                    ),
                }
            )
        )

    return results


def serialize_batch(batch: InventoryBatch) -> BatchRead:
    today = today_ist()

    days = (
        (batch.expiry_date - today).days
        if batch.expiry_date is not None
        else None
    )

    result = BatchRead.model_validate(batch)

    return result.model_copy(
        update={
            "expiry_status": expiry_status(
                batch.expiry_date,
                batch.quantity,
                today,
            ),
            "days_to_expiry": days,
        }
    )


def list_products(
    db: Session,
    retailer_id: UUID,
    search: str = "",
    include_archived: bool = False,
) -> list[ProductRead]:
    statement = select(Product).where(
        Product.retailer_id == retailer_id,
    )

    if not include_archived:
        statement = statement.where(
            Product.is_active.is_(True)
        )

    search = search.strip()

    if search:
        statement = statement.where(
            or_(
                Product.name.icontains(
                    search, autoescape=True
                ),
                Product.sku.icontains(
                    search, autoescape=True
                ),
                Product.category.icontains(
                    search, autoescape=True
                ),
            )
        )

    statement = statement.order_by(
        Product.created_at.desc(),
        Product.id,
    )

    products = list(db.scalars(statement).all())

    return product_summaries(
        db,
        retailer_id,
        products,
    )


def create_product(
    db: Session,
    retailer_id: UUID,
    data: ProductCreate,
) -> ProductRead:
    product = Product(
        retailer_id=retailer_id,
        **data.model_dump(),
    )

    db.add(product)
    db.flush()
    db.refresh(product)

    result = product_summaries(
        db, retailer_id, [product]
    )[0]

    db.commit()

    return result


def get_product(
    db: Session,
    retailer_id: UUID,
    product_id: UUID,
) -> ProductRead:
    product = owned_product(
        db,
        retailer_id,
        product_id,
    )

    return product_summaries(
        db, retailer_id, [product]
    )[0]


def update_product(
    db: Session,
    retailer_id: UUID,
    product_id: UUID,
    data: ProductUpdate,
) -> ProductRead:
    product = owned_product(
        db,
        retailer_id,
        product_id,
        lock=True,
    )

    require_active(product)

    for field, value in data.model_dump(
        exclude_unset=True
    ).items():
        setattr(product, field, value)

    db.flush()
    db.refresh(product)

    result = product_summaries(
        db, retailer_id, [product]
    )[0]

    db.commit()

    return result


def archive_product(
    db: Session,
    retailer_id: UUID,
    product_id: UUID,
) -> ProductRead:
    product = owned_product(
        db,
        retailer_id,
        product_id,
        lock=True,
    )

    summary = product_summaries(
        db, retailer_id, [product]
    )[0]

    if summary.total_quantity > 0:
        raise InventoryError(
            409,
            "PRODUCT_HAS_STOCK",
            "Adjust remaining stock to zero before archiving.",
        )

    product.is_active = False

    db.flush()
    db.refresh(product)

    result = product_summaries(
        db, retailer_id, [product]
    )[0]

    db.commit()

    return result


def list_batches(
    db: Session,
    retailer_id: UUID,
    product_id: UUID,
) -> list[BatchRead]:
    owned_product(db, retailer_id, product_id)

    statement = (
        select(InventoryBatch)
        .join(
            Product,
            Product.id == InventoryBatch.product_id,
        )
        .where(
            Product.retailer_id == retailer_id,
            Product.id == product_id,
        )
        .order_by(
            InventoryBatch.expiry_date.asc().nulls_last(),
            InventoryBatch.created_at.desc(),
        )
    )

    batches = db.scalars(statement).all()

    return [
        serialize_batch(batch)
        for batch in batches
    ]


def create_batch(
    db: Session,
    retailer_id: UUID,
    product_id: UUID,
    data: BatchCreate,
) -> BatchRead:
    product = owned_product(
        db,
        retailer_id,
        product_id,
        lock=True,
    )

    require_active(product)

    batch = InventoryBatch(
        product_id=product.id,
        **data.model_dump(),
    )

    db.add(batch)
    db.flush()

    if batch.quantity > 0:
        movement = StockMovement(
            batch_id=batch.id,
            movement_type="RECEIPT",
            quantity_change=batch.quantity,
            reason="Initial batch stock received",
        )

        db.add(movement)

    db.flush()
    db.refresh(batch)

    result = serialize_batch(batch)

    db.commit()

    return result


def update_batch(
    db: Session,
    retailer_id: UUID,
    batch_id: UUID,
    data: BatchUpdate,
) -> BatchRead:
    batch = owned_batch(
        db,
        retailer_id,
        batch_id,
        lock=True,
    )

    updates = data.model_dump(exclude_unset=True)

    received_date = updates.get(
        "received_date",
        batch.received_date,
    )

    expiry_date = updates.get(
        "expiry_date",
        batch.expiry_date,
    )

    if (
        expiry_date is not None
        and expiry_date < received_date
    ):
        raise InventoryError(
            422,
            "INVALID_EXPIRY_DATE",
            "Expiry date cannot be before received date.",
        )

    for field, value in updates.items():
        setattr(batch, field, value)

    db.flush()
    db.refresh(batch)

    result = serialize_batch(batch)

    db.commit()

    return result


def adjust_stock(
    db: Session,
    retailer_id: UUID,
    batch_id: UUID,
    data: StockAdjustment,
) -> BatchRead:
    batch = owned_batch(
        db,
        retailer_id,
        batch_id,
        lock=True,
    )

    new_quantity = (
        batch.quantity + data.quantity_change
    )

    if new_quantity < 0:
        raise InventoryError(
            409,
            "INSUFFICIENT_STOCK",
            "Stock adjustment would create negative stock.",
        )

    if new_quantity > MAX_QUANTITY:
        raise InventoryError(
            422,
            "QUANTITY_LIMIT_EXCEEDED",
            "The resulting quantity exceeds the supported limit.",
        )

    batch.quantity = new_quantity

    movement = StockMovement(
        batch_id=batch.id,
        movement_type="ADJUSTMENT",
        quantity_change=data.quantity_change,
        reason=data.reason,
    )

    db.add(movement)

    # Quantity and movement history are committed together.
    db.flush()
    db.refresh(batch)

    result = serialize_batch(batch)

    db.commit()

    return result


def list_movements(
    db: Session,
    retailer_id: UUID,
    batch_id: UUID,
    limit: int = 100,
) -> list[StockMovementRead]:
    owned_batch(db, retailer_id, batch_id)

    statement = (
        select(StockMovement)
        .join(
            InventoryBatch,
            InventoryBatch.id == StockMovement.batch_id,
        )
        .join(
            Product,
            Product.id == InventoryBatch.product_id,
        )
        .where(
            Product.retailer_id == retailer_id,
            InventoryBatch.id == batch_id,
        )
        .order_by(
            StockMovement.created_at.desc(),
            StockMovement.id,
        )
        .limit(limit)
    )

    movements = db.scalars(statement).all()

    return [
        StockMovementRead.model_validate(movement)
        for movement in movements
    ]