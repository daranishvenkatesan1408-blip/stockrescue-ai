from typing import Annotated

from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    status,
)
from sqlalchemy.orm import Session

from app.api.dependencies import CurrentUser
from app.db.session import get_db
from app.schemas.retailer import (
    RetailerCreate,
    RetailerResponse,
    RetailerUpdate,
)
from app.services.retailer import (
    RetailerAlreadyExistsError,
    RetailerDatabaseError,
    RetailerNotFoundError,
    create_retailer,
    get_current_retailer,
    update_retailer,
)


router = APIRouter(
    prefix="/retailers",
    tags=["Retailers"],
)


DatabaseSession = Annotated[
    Session,
    Depends(get_db),
]


@router.post(
    "",
    status_code=status.HTTP_201_CREATED,
    summary="Create retailer profile",
)
def create_retailer_profile(
    data: RetailerCreate,
    user: CurrentUser,
    db: DatabaseSession,
):
    try:
        retailer = create_retailer(
            db,
            user,
            data,
        )

        return {
            "success": True,
            "data": RetailerResponse.model_validate(
                retailer
            ).model_dump(mode="json"),
            "message": (
                "Retailer profile created successfully."
            ),
        }

    except RetailerAlreadyExistsError as error:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail={
                "code": "RETAILER_ALREADY_EXISTS",
                "message": (
                    "Retailer profile already exists."
                ),
            },
        ) from error

    except RetailerDatabaseError as error:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail={
                "code": "DATABASE_UNAVAILABLE",
                "message": (
                    "Unable to create retailer profile. "
                    "Please try again."
                ),
            },
        ) from error


@router.get(
    "/me",
    summary="Get current retailer profile",
)
def get_retailer_profile(
    user: CurrentUser,
    db: DatabaseSession,
):
    try:
        retailer = get_current_retailer(
            db,
            user,
        )

        return {
            "success": True,
            "data": RetailerResponse.model_validate(
                retailer
            ).model_dump(mode="json"),
            "message": (
                "Retailer profile retrieved successfully."
            ),
        }

    except RetailerNotFoundError as error:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail={
                "code": "RETAILER_NOT_FOUND",
                "message": (
                    "Retailer profile not found. "
                    "Please complete onboarding."
                ),
            },
        ) from error

    except RetailerDatabaseError as error:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail={
                "code": "DATABASE_UNAVAILABLE",
                "message": (
                    "Unable to retrieve retailer profile. "
                    "Please try again."
                ),
            },
        ) from error


@router.patch(
    "/me",
    summary="Update current retailer profile",
)
def update_retailer_profile(
    data: RetailerUpdate,
    user: CurrentUser,
    db: DatabaseSession,
):
    try:
        retailer = update_retailer(
            db,
            user,
            data,
        )

        return {
            "success": True,
            "data": RetailerResponse.model_validate(
                retailer
            ).model_dump(mode="json"),
            "message": (
                "Retailer profile updated successfully."
            ),
        }

    except RetailerNotFoundError as error:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail={
                "code": "RETAILER_NOT_FOUND",
                "message": "Retailer profile not found.",
            },
        ) from error

    except RetailerDatabaseError as error:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail={
                "code": "DATABASE_UNAVAILABLE",
                "message": (
                    "Unable to update retailer profile. "
                    "Please try again."
                ),
            },
        ) from error