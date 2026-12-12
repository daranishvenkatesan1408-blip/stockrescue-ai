from uuid import UUID

from sqlalchemy import select
from sqlalchemy.exc import IntegrityError, SQLAlchemyError
from sqlalchemy.orm import Session

from app.core.security import AuthenticatedUser
from app.models.retailer import Retailer
from app.schemas.retailer import (
    RetailerCreate,
    RetailerUpdate,
)


class RetailerNotFoundError(Exception):
    """Raised when a retailer profile does not exist."""


class RetailerAlreadyExistsError(Exception):
    """Raised when a user already has a retailer profile."""


class RetailerDatabaseError(Exception):
    """Raised when a retailer database operation fails."""


def get_retailer_by_user_id(
    db: Session,
    user_id: UUID,
) -> Retailer | None:

    statement = select(Retailer).where(
        Retailer.user_id == user_id
    )

    try:
        return db.execute(
            statement
        ).scalar_one_or_none()

    except SQLAlchemyError as error:
        db.rollback()

        raise RetailerDatabaseError(
            "Unable to retrieve retailer profile."
        ) from error


def get_current_retailer(
    db: Session,
    user: AuthenticatedUser,
) -> Retailer:

    retailer = get_retailer_by_user_id(
        db,
        user.user_id,
    )

    if retailer is None:
        raise RetailerNotFoundError(
            "Retailer profile not found."
        )

    return retailer


def create_retailer(
    db: Session,
    user: AuthenticatedUser,
    data: RetailerCreate,
) -> Retailer:

    existing_retailer = get_retailer_by_user_id(
        db,
        user.user_id,
    )

    if existing_retailer is not None:
        raise RetailerAlreadyExistsError(
            "Retailer profile already exists."
        )

    retailer = Retailer(
        user_id=user.user_id,
        email=user.email,
        owner_name=data.owner_name,
        store_name=data.store_name,
        phone=data.phone,
        city=data.city,
        pincode=data.pincode,
    )

    try:
        db.add(retailer)
        db.flush()
        db.refresh(retailer)
        db.commit()

        return retailer

    except IntegrityError as error:
        db.rollback()

        existing_retailer = get_retailer_by_user_id(
            db,
            user.user_id,
        )

        if existing_retailer is not None:
            raise RetailerAlreadyExistsError(
                "Retailer profile already exists."
            ) from error

        raise RetailerDatabaseError(
            "Unable to create retailer profile."
        ) from error

    except SQLAlchemyError as error:
        db.rollback()

        raise RetailerDatabaseError(
            "Unable to create retailer profile."
        ) from error


def update_retailer(
    db: Session,
    user: AuthenticatedUser,
    data: RetailerUpdate,
) -> Retailer:

    retailer = get_current_retailer(
        db,
        user,
    )

    update_data = data.model_dump(
        exclude_unset=True,
    )

    for field, value in update_data.items():
        setattr(retailer, field, value)

    retailer.email = user.email

    try:
        db.flush()
        db.refresh(retailer)
        db.commit()

        return retailer

    except SQLAlchemyError as error:
        db.rollback()

        raise RetailerDatabaseError(
            "Unable to update retailer profile."
        ) from error