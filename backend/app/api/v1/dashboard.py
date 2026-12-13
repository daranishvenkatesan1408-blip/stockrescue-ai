from fastapi import APIRouter

from app.api.dependencies import CurrentUser
from app.api.v1.inventory import Database, execute
from app.services import dashboard


router = APIRouter(tags=["Dashboard"])


@router.get("/dashboard/summary")
def get_summary(user: CurrentUser, db: Database):
    return execute(
        db, user, dashboard.get_dashboard,
        message="Dashboard and recommendations retrieved successfully.",
    )
