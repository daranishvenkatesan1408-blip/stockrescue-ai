from datetime import datetime, timedelta, timezone
from types import SimpleNamespace
from uuid import uuid4

import jwt
import pytest
from cryptography.hazmat.primitives.asymmetric import ec
from fastapi import FastAPI
from fastapi.testclient import TestClient
from starlette.exceptions import HTTPException

from app.api.dependencies import CurrentUser
from app.core import security
from app.core.exceptions import http_exception_handler


@pytest.fixture
def signing_keys(monkeypatch):
    private_key = ec.generate_private_key(
        ec.SECP256R1()
    )

    public_key = private_key.public_key()

    class MockJWKSClient:
        def get_signing_key_from_jwt(self, token):
            return SimpleNamespace(key=public_key)

    monkeypatch.setattr(
        security,
        "get_jwks_client",
        lambda: MockJWKSClient(),
    )

    return private_key


def create_token(private_key, **overrides):
    now = datetime.now(timezone.utc)

    payload = {
        "sub": str(uuid4()),
        "email": "retailer@example.com",
        "role": "authenticated",
        "is_anonymous": False,
        "iss": (
            f"{security.settings.SUPABASE_URL.rstrip('/')}"
            "/auth/v1"
        ),
        "aud": security.settings.SUPABASE_JWT_AUDIENCE,
        "iat": now,
        "exp": now + timedelta(minutes=15),
    }

    payload.update(overrides)

    token = jwt.encode(
        payload,
        private_key,
        algorithm="ES256",
        headers={"kid": "test-signing-key"},
    )

    return token, payload


@pytest.fixture
def client():
    app = FastAPI()

    app.add_exception_handler(
        HTTPException,
        http_exception_handler,
    )

    @app.get("/protected")
    def protected_route(user: CurrentUser):
        return {
            "success": True,
            "data": {
                "user_id": str(user.user_id),
                "email": user.email,
            },
        }

    return TestClient(app)


def test_valid_token(client, signing_keys):
    token, payload = create_token(signing_keys)

    response = client.get(
        "/protected",
        headers={"Authorization": f"Bearer {token}"},
    )

    assert response.status_code == 200
    assert response.json()["success"] is True
    assert (
        response.json()["data"]["user_id"]
        == payload["sub"]
    )
    assert (
        response.json()["data"]["email"]
        == payload["email"]
    )


def test_missing_token(client):
    response = client.get("/protected")

    assert response.status_code == 401
    assert response.json()["success"] is False
    assert (
        response.json()["error"]["code"]
        == "AUTHENTICATION_REQUIRED"
    )
    assert response.headers["WWW-Authenticate"] == "Bearer"


def test_invalid_token(client):
    response = client.get(
        "/protected",
        headers={"Authorization": "Bearer invalid-token"},
    )

    assert response.status_code == 401
    assert (
        response.json()["error"]["code"]
        == "INVALID_ACCESS_TOKEN"
    )


def test_expired_token(client, signing_keys):
    token, _ = create_token(
        signing_keys,
        exp=datetime.now(timezone.utc)
        - timedelta(minutes=5),
    )

    response = client.get(
        "/protected",
        headers={"Authorization": f"Bearer {token}"},
    )

    assert response.status_code == 401


def test_wrong_issuer(client, signing_keys):
    token, _ = create_token(
        signing_keys,
        iss="https://invalid.example.com/auth/v1",
    )

    response = client.get(
        "/protected",
        headers={"Authorization": f"Bearer {token}"},
    )

    assert response.status_code == 401


def test_wrong_audience(client, signing_keys):
    token, _ = create_token(
        signing_keys,
        aud="invalid-audience",
    )

    response = client.get(
        "/protected",
        headers={"Authorization": f"Bearer {token}"},
    )

    assert response.status_code == 401


def test_invalid_signature(client, signing_keys):
    different_key = ec.generate_private_key(
        ec.SECP256R1()
    )

    token, _ = create_token(different_key)

    response = client.get(
        "/protected",
        headers={"Authorization": f"Bearer {token}"},
    )

    assert response.status_code == 401


def test_invalid_user_id(client, signing_keys):
    token, _ = create_token(
        signing_keys,
        sub="invalid-uuid",
    )

    response = client.get(
        "/protected",
        headers={"Authorization": f"Bearer {token}"},
    )

    assert response.status_code == 401


def test_anonymous_user(client, signing_keys):
    token, _ = create_token(
        signing_keys,
        is_anonymous=True,
    )

    response = client.get(
        "/protected",
        headers={"Authorization": f"Bearer {token}"},
    )

    assert response.status_code == 401


def test_invalid_role(client, signing_keys):
    token, _ = create_token(
        signing_keys,
        role="anon",
    )

    response = client.get(
        "/protected",
        headers={"Authorization": f"Bearer {token}"},
    )

    assert response.status_code == 401


def test_authentication_unavailable(
    client,
    monkeypatch,
):
    def unavailable(token):
        raise security.AuthenticationUnavailableError(
            "Authentication unavailable."
        )

    monkeypatch.setattr(
        "app.api.dependencies.verify_access_token",
        unavailable,
    )

    response = client.get(
        "/protected",
        headers={"Authorization": "Bearer test-token"},
    )

    assert response.status_code == 503
    assert (
        response.json()["error"]["code"]
        == "AUTHENTICATION_UNAVAILABLE"
    )