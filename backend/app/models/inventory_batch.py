import uuid
from datetime import date, datetime
from decimal import Decimal

from sqlalchemy import (
    CheckConstraint,
    Date,
    DateTime,
    ForeignKey,
    Integer,
    Numeric,
    String,
    UniqueConstraint,
    Uuid,
    func,
)
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base


class InventoryBatch(Base):
    __tablename__ = "inventory_batches"

    __table_args__ = (
        UniqueConstraint(
            "product_id",
            "batch_number",
            name="uq_batches_product_number",
        ),
        CheckConstraint(
            "quantity >= 0",
            name="ck_batches_quantity",
        ),
        CheckConstraint(
            "cost_price >= 0",
            name="ck_batches_cost_price",
        ),
        CheckConstraint(
            "expiry_date IS NULL OR expiry_date >= received_date",
            name="ck_batches_expiry_date",
        ),
        CheckConstraint(
            "length(trim(batch_number)) > 0",
            name="ck_batches_number",
        ),
    )

    id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4,
    )

    product_id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True),
        ForeignKey("products.id", ondelete="RESTRICT"),
        nullable=False,
        index=True,
    )

    batch_number: Mapped[str] = mapped_column(
        String(80),
        nullable=False,
    )

    quantity: Mapped[int] = mapped_column(
        Integer,
        nullable=False,
        default=0,
        server_default="0",
    )

    cost_price: Mapped[Decimal] = mapped_column(
        Numeric(12, 2),
        nullable=False,
    )

    received_date: Mapped[date] = mapped_column(
        Date,
        nullable=False,
    )

    expiry_date: Mapped[date | None] = mapped_column(
        Date,
        nullable=True,
        index=True,
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False,
        server_default=func.now(),
    )