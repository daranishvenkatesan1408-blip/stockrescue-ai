import logging

from fastapi import FastAPI
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from sqlalchemy import text
from sqlalchemy.exc import SQLAlchemyError
from starlette.exceptions import HTTPException

from app.api.v1.dashboard import router as dashboard_router
from app.api.v1.inventory import router as inventory_router
from app.api.v1.retailers import router as retailer_router
from app.api.v1.sales import router as sales_router
from app.core.config import settings
from app.core.exceptions import (
    http_exception_handler,
    validation_exception_handler,
)
from app.db.session import engine


logger = logging.getLogger(__name__)


app = FastAPI(
    title=f"{settings.APP_NAME} API",
    description=(
        "StockRescue AI helps local retailers manage "
        "inventory, track expiry dates and stock movements, "
        "record sales, and reduce inventory waste."
    ),
    version=settings.APP_VERSION,
    docs_url="/docs",
    redoc_url="/redoc",
)


app.add_exception_handler(
    HTTPException,
    http_exception_handler,
)

app.add_exception_handler(
    RequestValidationError,
    validation_exception_handler,
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=[
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE",
        "OPTIONS",
    ],
    allow_headers=[
        "Authorization",
        "Content-Type",
        "Accept",
    ],
)


app.include_router(
    retailer_router,
    prefix=settings.API_V1_PREFIX,
)

app.include_router(
    inventory_router,
    prefix=settings.API_V1_PREFIX,
)


app.include_router(
    sales_router,
    prefix=settings.API_V1_PREFIX,
)


app.include_router(
    dashboard_router,
    prefix=settings.API_V1_PREFIX,
)


@app.get("/", tags=["General"])
def root():
    return {
        "success": True,
        "data": {
            "name": f"{settings.APP_NAME} API",
            "version": settings.APP_VERSION,
            "documentation": "/docs",
            "health": "/health",
        },
        "message": "Welcome to StockRescue AI API",
    }


@app.get("/health", tags=["Health"])
def health_check():
    return {
        "success": True,
        "data": {
            "service": "stockrescue-ai-backend",
            "status": "healthy",
            "version": settings.APP_VERSION,
            "environment": settings.APP_ENV,
        },
        "message": "Backend service is running",
    }


@app.get("/health/db", tags=["Health"])
def database_health_check():
    try:
        with engine.connect() as connection:
            connection.execute(
                text("SELECT 1")
            ).scalar_one()

        return {
            "success": True,
            "data": {
                "database": "postgresql",
                "status": "connected",
            },
            "message": "Database connection is healthy",
        }

    except SQLAlchemyError as error:
        logger.warning(
            "Database health check failed: %s",
            type(error).__name__,
        )

        return JSONResponse(
            status_code=503,
            content={
                "success": False,
                "error": {
                    "code": "DATABASE_UNAVAILABLE",
                    "message": (
                        "Database is temporarily unavailable"
                    ),
                },
            },
        )
