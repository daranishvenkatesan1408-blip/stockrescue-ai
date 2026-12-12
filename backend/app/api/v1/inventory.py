import logging
from typing import Annotated
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.exc import IntegrityError, SQLAlchemyError
from sqlalchemy.orm import Session

from app.api.dependencies import CurrentUser
from app.core.security import AuthenticatedUser
from app.db.session import get_db
from app.schemas.inventory import (
    BatchCreate,
    BatchUpdate,
    ProductCreate,
    ProductUpdate,
    StockAdjustment,
)
from app.services import inventory
from app.services.retailer import (
    RetailerDatabaseError,
    RetailerNotFoundError,
    get_current_retailer,
)


logger = logging.getLogger(__name__)

router = APIRouter(tags=["Inventory"])

Database = Annotated[Session, Depends(get_db)]


def execute(
    db: Session,
    user: AuthenticatedUser,
    operation,
    *args,
    message: str = "Operation completed successfully.",
):
    try:
        retailer = get_current_retailer(db, user)

        result = operation(
            db, retailer.id, *args
        )

        return {
            "success": True,
            "data": result,
            "message": message,
        }

    except inventory.InventoryError as error:
        db.rollback()

        raise HTTPException(
            status_code=error.status_code,
            detail={
                "code": error.code,
                "message": error.message,
            },
        ) from error

    except RetailerNotFoundError as error:
        db.rollback()

        raise HTTPException(
            status_code=404,
            detail={
                "code": "RETAILER_NOT_FOUND",
                "message": (
                    "Complete retailer onboarding before "
                    "managing inventory."
                ),
            },
        ) from error

    except IntegrityError as error:
        db.rollback()

        constraint = getattr(
            getattr(error.orig, "diag", None),
            "constraint_name",
            None,
        )

        if constraint == "uq_products_retailer_sku":
            code = "DUPLICATE_SKU"
            message = (
                "A product with this SKU already exists."
            )

        elif constraint == "uq_batches_product_number":
            code = "DUPLICATE_BATCH_NUMBER"
            message = (
                "This batch number already exists "
                "for the selected product."
            )

        else:
            code = "INVENTORY_CONFLICT"
            message = (
                "The operation conflicts with "
                "inventory database constraints."
            )

        raise HTTPException(
            status_code=409,
            detail={
                "code": code,
                "message": message,
            },
        ) from error

    except (RetailerDatabaseError, SQLAlchemyError) as error:
        db.rollback()

        logger.warning(
            "Inventory database operation failed: %s",
            type(error).__name__,
        )

        raise HTTPException(
            status_code=503,
            detail={
                "code": "DATABASE_UNAVAILABLE",
                "message": (
                    "Inventory service is temporarily "
                    "unavailable. Please try again."
                ),
            },
        ) from error


@router.get("/products")
def get_products(
    user: CurrentUser,
    db: Database,
    search: Annotated[
        str, Query(max_length=150)
    ] = "",
    include_archived: bool = False,
):
    return execute(
        db,
        user,
        inventory.list_products,
        search,
        include_archived,
        message="Products retrieved successfully.",
    )


@router.post("/products", status_code=201)
def post_product(
    data: ProductCreate,
    user: CurrentUser,
    db: Database,
):
    return execute(
        db,
        user,
        inventory.create_product,
        data,
        message="Product created successfully.",
    )


@router.get("/products/{product_id}")
def get_product(
    product_id: UUID,
    user: CurrentUser,
    db: Database,
):
    return execute(
        db,
        user,
        inventory.get_product,
        product_id,
        message="Product retrieved successfully.",
    )


@router.patch("/products/{product_id}")
def patch_product(
    product_id: UUID,
    data: ProductUpdate,
    user: CurrentUser,
    db: Database,
):
    return execute(
        db,
        user,
        inventory.update_product,
        product_id,
        data,
        message="Product updated successfully.",
    )


@router.delete("/products/{product_id}")
def delete_product(
    product_id: UUID,
    user: CurrentUser,
    db: Database,
):
    return execute(
        db,
        user,
        inventory.archive_product,
        product_id,
        message="Product archived successfully.",
    )


@router.get("/products/{product_id}/batches")
def get_batches(
    product_id: UUID,
    user: CurrentUser,
    db: Database,
):
    return execute(
        db,
        user,
        inventory.list_batches,
        product_id,
        message="Inventory batches retrieved successfully.",
    )


@router.post(
    "/products/{product_id}/batches",
    status_code=201,
)
def post_batch(
    product_id: UUID,
    data: BatchCreate,
    user: CurrentUser,
    db: Database,
):
    return execute(
        db,
        user,
        inventory.create_batch,
        product_id,
        data,
        message="Inventory batch created successfully.",
    )


@router.patch("/batches/{batch_id}")
def patch_batch(
    batch_id: UUID,
    data: BatchUpdate,
    user: CurrentUser,
    db: Database,
):
    return execute(
        db,
        user,
        inventory.update_batch,
        batch_id,
        data,
        message="Inventory batch updated successfully.",
    )


@router.post("/batches/{batch_id}/adjustments")
def post_adjustment(
    batch_id: UUID,
    data: StockAdjustment,
    user: CurrentUser,
    db: Database,
):
    return execute(
        db,
        user,
        inventory.adjust_stock,
        batch_id,
        data,
        message="Stock adjusted successfully.",
    )


@router.get("/batches/{batch_id}/movements")
def get_movements(
    batch_id: UUID,
    user: CurrentUser,
    db: Database,
    limit: Annotated[
        int, Query(ge=1, le=500)
    ] = 100,
):
    return execute(
        db,
        user,
        inventory.list_movements,
        batch_id,
        limit,
        message="Stock movement history retrieved successfully.",
    )