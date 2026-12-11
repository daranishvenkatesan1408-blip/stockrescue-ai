from unittest.mock import patch

from fastapi.testclient import TestClient
from sqlalchemy.exc import OperationalError

from app.main import app
from app.core.config import settings


client = TestClient(app)


def test_root_endpoint():
    response = client.get("/")

    assert response.status_code == 200

    body = response.json()

    assert body["success"] is True
    assert body["data"]["name"] == "StockRescue AI API"
    assert body["data"]["version"] == settings.APP_VERSION
    assert body["data"]["documentation"] == "/docs"
    assert body["data"]["health"] == "/health"


def test_health_endpoint():
    response = client.get("/health")

    assert response.status_code == 200

    body = response.json()

    assert body["success"] is True
    assert body["data"]["status"] == "healthy"
    assert body["data"]["service"] == "stockrescue-ai-backend"
    assert body["data"]["version"] == settings.APP_VERSION
    assert body["data"]["environment"] == settings.APP_ENV


def test_swagger_documentation():
    response = client.get("/docs")

    assert response.status_code == 200


def test_redoc_documentation():
    response = client.get("/redoc")

    assert response.status_code == 200


def test_openapi_schema():
    response = client.get("/openapi.json")

    assert response.status_code == 200

    schema = response.json()

    assert schema["info"]["title"] == "StockRescue AI API"
    assert "/health" in schema["paths"]
    assert "/health/db" in schema["paths"]


def test_cors_allowed_origin():
    response = client.options(
        "/health",
        headers={
            "Origin": "http://localhost:3000",
            "Access-Control-Request-Method": "GET",
        },
    )

    assert response.status_code == 200
    assert (
        response.headers["access-control-allow-origin"]
        == "http://localhost:3000"
    )


def test_cors_disallowed_origin():
    response = client.options(
        "/health",
        headers={
            "Origin": "https://untrusted.example",
            "Access-Control-Request-Method": "GET",
        },
    )

    assert response.status_code == 400
    assert "access-control-allow-origin" not in response.headers


def test_unknown_endpoint():
    response = client.get("/unknown-endpoint")

    assert response.status_code == 404


def test_database_health_connected():
    response = client.get("/health/db")

    assert response.status_code == 200

    body = response.json()

    assert body["success"] is True
    assert body["data"]["database"] == "postgresql"
    assert body["data"]["status"] == "connected"


def test_database_health_unavailable():
    with patch(
        "app.main.engine.connect",
        side_effect=OperationalError(
            None,
            None,
            Exception("Simulated database outage"),
        ),
    ):
        response = client.get("/health/db")

    assert response.status_code == 503

    body = response.json()

    assert body["success"] is False
    assert body["error"]["code"] == "DATABASE_UNAVAILABLE"
    assert (
        body["error"]["message"]
        == "Database is temporarily unavailable"
    )

    assert "Simulated database outage" not in response.text