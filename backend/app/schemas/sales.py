from datetime import datetime
from decimal import Decimal
from typing import Annotated
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field, computed_field

from app.schemas.inventory import InventoryInput, MAX_QUANTITY, Money


class SaleCreate(InventoryInput):
    product_id: UUID
    quantity: Annotated[int, Field(strict=True, gt=0, le=MAX_QUANTITY)]
    unit_price: Money | None = None


class SaleRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    retailer_id: UUID
    product_id: UUID
    product_name: str
    product_sku: str
    quantity: int
    unit_price: Decimal
    total_revenue: Decimal
    total_cost: Decimal
    sold_at: datetime

    @computed_field
    @property
    def gross_profit(self) -> Decimal:
        return self.total_revenue - self.total_cost
