from typing import Annotated

from fastapi import APIRouter, Query

from app.api.dependencies import CurrentUser
from app.api.v1.inventory import Database, execute
from app.schemas.sales import SaleCreate
from app.services import sales


router = APIRouter(tags=["Sales"])


@router.post("/sales", status_code=201)
def post_sale(data: SaleCreate, user: CurrentUser, db: Database):
    return execute(
        db, user, sales.create_sale, data,
        message="Sale recorded and stock updated successfully.",
    )


@router.get("/sales")
def get_sales(
    user: CurrentUser,
    db: Database,
    limit: Annotated[int, Query(ge=1, le=200)] = 100,
    offset: Annotated[int, Query(ge=0)] = 0,
):
    return execute(
        db, user, sales.list_sales, limit, offset,
        message="Sales retrieved successfully.",
    )
