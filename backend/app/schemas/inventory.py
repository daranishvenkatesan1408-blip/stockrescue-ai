from datetime import date, datetime
from decimal import Decimal
from typing import Annotated, ClassVar
from uuid import UUID

from pydantic import (
    BaseModel,
    BeforeValidator,
    ConfigDict,
    Field,
    StringConstraints,
    model_validator,
)


MAX_QUANTITY = 2_147_483_647


def normalize_sku(value):
    if isinstance(value, str):
        return value.strip().upper()
    return value


ProductName = Annotated[
    str,
    StringConstraints(
        strip_whitespace=True, min_length=1, max_length=150
    ),
]

SKU = Annotated[
    str,
    StringConstraints(min_length=1, max_length=60),
    BeforeValidator(normalize_sku),
]

Category = Annotated[
    str,
    StringConstraints(
        strip_whitespace=True, min_length=1, max_length=100
    ),
]

Unit = Annotated[
    str,
    StringConstraints(
        strip_whitespace=True, min_length=1, max_length=30
    ),
]

BatchNumber = Annotated[
    str,
    StringConstraints(
        strip_whitespace=True, min_length=1, max_length=80
    ),
]

Money = Annotated[
    Decimal,
    Field(ge=0, max_digits=12, decimal_places=2),
]

Quantity = Annotated[
    int,
    Field(strict=True, ge=0, le=MAX_QUANTITY),
]

Reason = Annotated[
    str,
    StringConstraints(
        strip_whitespace=True, min_length=1, max_length=255
    ),
]


class InventoryInput(BaseModel):
    model_config = ConfigDict(extra="forbid")


class InventoryPatch(InventoryInput):
    nullable_fields: ClassVar[frozenset[str]] = frozenset()

    @model_validator(mode="after")
    def validate_patch(self):
        if not self.model_fields_set:
            raise ValueError("Provide at least one field to update.")

        for field in self.model_fields_set:
            if (
                getattr(self, field) is None
                and field not in self.nullable_fields
            ):
                raise ValueError(f"{field} cannot be null.")

        return self


class ProductCreate(InventoryInput):
    name: ProductName
    sku: SKU
    category: Category
    unit: Unit
    selling_price: Money
    reorder_level: Quantity = 0


class ProductUpdate(InventoryPatch):
    name: ProductName | None = None
    sku: SKU | None = None
    category: Category | None = None
    unit: Unit | None = None
    selling_price: Money | None = None
    reorder_level: Quantity | None = None


class BatchCreate(InventoryInput):
    batch_number: BatchNumber
    quantity: Quantity
    cost_price: Money
    received_date: date
    expiry_date: date | None = None

    @model_validator(mode="after")
    def validate_dates(self):
        if (
            self.expiry_date is not None
            and self.expiry_date < self.received_date
        ):
            raise ValueError(
                "Expiry date cannot be before received date."
            )

        return self


class BatchUpdate(InventoryPatch):
    nullable_fields: ClassVar[frozenset[str]] = frozenset(
        {"expiry_date"}
    )

    batch_number: BatchNumber | None = None
    cost_price: Money | None = None
    received_date: date | None = None
    expiry_date: date | None = None


class StockAdjustment(InventoryInput):
    quantity_change: Annotated[
        int,
        Field(
            strict=True,
            ge=-MAX_QUANTITY,
            le=MAX_QUANTITY,
        ),
    ]
    reason: Reason

    @model_validator(mode="after")
    def validate_quantity(self):
        if self.quantity_change == 0:
            raise ValueError("Stock adjustment cannot be zero.")

        return self


class ProductRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    retailer_id: UUID
    name: str
    sku: str
    category: str
    unit: str
    selling_price: Decimal
    reorder_level: int
    is_active: bool
    created_at: datetime
    updated_at: datetime

    batch_count: int = 0
    total_quantity: int = 0
    available_quantity: int = 0
    expired_quantity: int = 0
    near_expiry_quantity: int = 0
    safe_quantity: int = 0
    low_stock: bool = False


class BatchRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    product_id: UUID
    batch_number: str
    quantity: int
    cost_price: Decimal
    received_date: date
    expiry_date: date | None
    created_at: datetime

    expiry_status: str = "SAFE"
    days_to_expiry: int | None = None


class StockMovementRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    batch_id: UUID
    movement_type: str
    quantity_change: int
    reference_id: UUID | None
    reason: str
    created_at: datetime