
from uuid import uuid4

import pytest
from fastapi.testclient import TestClient
from sqlalchemy.orm import Session

from app.api.dependencies import get_current_user
from app.core.security import AuthenticatedUser
from app.db.session import engine, get_db
from app.main import app


BASE_URL = "/api/v1/retailers"


@pytest.fixture
def retailer_client():
    connection = engine.connect()
    transaction = connection.begin()

    db = Session(
        bind=connection,
        autoflush=False,
        expire_on_commit=False,
        join_transaction_mode="create_savepoint",
    )

    users = {
        "retailer1": AuthenticatedUser(
            user_id=uuid4(),
            email="automated.retailer1@example.com",
        ),
        "retailer2": AuthenticatedUser(
            user_id=uuid4(),
            email="automated.retailer2@example.com",
        ),
    }

    active_user = {"name": "retailer1"}

    def override_get_db():
        yield db

    def override_current_user():
        return users[active_user["name"]]

    original_overrides = app.dependency_overrides.copy()

    app.dependency_overrides[get_db] = override_get_db
    app.dependency_overrides[get_current_user] = override_current_user

    try:
        with TestClient(app) as client:
            yield client, users, active_user
    finally:
        app.dependency_overrides.clear()
        app.dependency_overrides.update(original_overrides)

        db.close()

        if transaction.is_active:
            transaction.rollback()

        connection.close()


def valid_payload():
    return {
        "owner_name": "Automated Test Retailer",
        "store_name": "Automated Test Store",
        "phone": "9876543210",
        "city": "Coimbatore",
        "pincode": "641001",
    }


def create_profile(client, payload=None):
    response = client.post(
        BASE_URL,
        json=payload if payload is not None else valid_payload(),
    )

    assert response.status_code == 201, response.text

    return response.json()["data"]


def test_create_retailer(retailer_client):
    client, users, _ = retailer_client

    data = create_profile(client)

    assert data["user_id"] == str(users["retailer1"].user_id)
    assert data["email"] == users["retailer1"].email
    assert data["store_name"] == "Automated Test Store"
    assert data["id"]
    assert data["created_at"]


def test_get_missing_retailer(retailer_client):
    client, _, _ = retailer_client

    response = client.get(f"{BASE_URL}/me")

    assert response.status_code == 404
    assert response.json()["error"]["code"] == "RETAILER_NOT_FOUND"


def test_get_existing_retailer(retailer_client):
    client, _, _ = retailer_client

    created = create_profile(client)

    response = client.get(f"{BASE_URL}/me")

    assert response.status_code == 200
    assert response.json()["success"] is True
    assert response.json()["data"]["id"] == created["id"]


def test_duplicate_retailer(retailer_client):
    client, _, _ = retailer_client

    create_profile(client)

    response = client.post(BASE_URL, json=valid_payload())

    assert response.status_code == 409
    assert (
        response.json()["error"]["code"]
        == "RETAILER_ALREADY_EXISTS"
    )


def test_update_retailer(retailer_client):
    client, _, _ = retailer_client

    created = create_profile(client)

    response = client.patch(
        f"{BASE_URL}/me",
        json={
            "store_name": "Updated Test Store",
            "city": "Salem",
            "pincode": "636001",
        },
    )

    assert response.status_code == 200

    updated = response.json()["data"]

    assert updated["id"] == created["id"]
    assert updated["store_name"] == "Updated Test Store"
    assert updated["city"] == "Salem"
    assert updated["pincode"] == "636001"
    assert updated["owner_name"] == created["owner_name"]
    assert updated["email"] == created["email"]

    retrieved = client.get(f"{BASE_URL}/me")

    assert retrieved.status_code == 200
    assert retrieved.json()["data"] == updated


def test_update_missing_retailer(retailer_client):
    client, _, _ = retailer_client

    response = client.patch(
        f"{BASE_URL}/me",
        json={"store_name": "Missing Store"},
    )

    assert response.status_code == 404
    assert response.json()["error"]["code"] == "RETAILER_NOT_FOUND"


@pytest.mark.parametrize(
    "field,value",
    [
        ("phone", "12345"),
        ("pincode", "123"),
        ("owner_name", ""),
        ("store_name", ""),
        ("city", ""),
    ],
)
def test_invalid_create_data(retailer_client, field, value):
    client, _, _ = retailer_client

    payload = valid_payload()
    payload[field] = value

    response = client.post(BASE_URL, json=payload)

    assert response.status_code == 422
    assert response.json()["error"]["code"] == "VALIDATION_ERROR"


def test_invalid_update_preserves_data(retailer_client):
    client, _, _ = retailer_client

    created = create_profile(client)

    response = client.patch(
        f"{BASE_URL}/me",
        json={"phone": "12345", "pincode": "123"},
    )

    assert response.status_code == 422

    retrieved = client.get(f"{BASE_URL}/me")

    assert retrieved.status_code == 200
    assert retrieved.json()["data"] == created


def test_empty_update_rejected(retailer_client):
    client, _, _ = retailer_client

    create_profile(client)

    response = client.patch(f"{BASE_URL}/me", json={})

    assert response.status_code == 422


def test_null_update_rejected(retailer_client):
    client, _, _ = retailer_client

    create_profile(client)

    response = client.patch(
        f"{BASE_URL}/me",
        json={"store_name": None},
    )

    assert response.status_code == 422


def test_cross_user_isolation(retailer_client):
    client, users, active_user = retailer_client

    first = create_profile(client)

    active_user["name"] = "retailer2"

    missing = client.get(f"{BASE_URL}/me")
    assert missing.status_code == 404

    missing_update = client.patch(
        f"{BASE_URL}/me",
        json={"store_name": "Unauthorized Update"},
    )

    assert missing_update.status_code == 404

    payload = valid_payload()
    payload["store_name"] = "Second Retailer Store"

    second = create_profile(client, payload)

    assert first["id"] != second["id"]
    assert first["user_id"] != second["user_id"]
    assert second["user_id"] == str(users["retailer2"].user_id)

    update = client.patch(
        f"{BASE_URL}/me",
        json={"store_name": "Second Updated Store"},
    )

    assert update.status_code == 200

    active_user["name"] = "retailer1"

    retrieved_first = client.get(f"{BASE_URL}/me")

    assert retrieved_first.status_code == 200
    assert retrieved_first.json()["data"] == first

    active_user["name"] = "retailer2"

    retrieved_second = client.get(f"{BASE_URL}/me")

    assert retrieved_second.status_code == 200
    assert retrieved_second.json()["data"]["id"] == second["id"]
    assert (
        retrieved_second.json()["data"]["store_name"]
        == "Second Updated Store"
    )


def test_create_identity_spoofing_rejected(retailer_client):
    client, users, _ = retailer_client

    payload = valid_payload()
    payload["user_id"] = str(users["retailer2"].user_id)

    response = client.post(BASE_URL, json=payload)

    assert response.status_code == 422
    assert response.json()["error"]["code"] == "VALIDATION_ERROR"


def test_update_identity_spoofing_rejected(retailer_client):
    client, users, _ = retailer_client

    created = create_profile(client)

    response = client.patch(
        f"{BASE_URL}/me",
        json={
            "user_id": str(users["retailer2"].user_id),
            "store_name": "Unauthorized Store",
        },
    )

    assert response.status_code == 422

    retrieved = client.get(f"{BASE_URL}/me")

    assert retrieved.status_code == 200
    assert retrieved.json()["data"] == created


def test_email_spoofing_rejected(retailer_client):
    client, _, _ = retailer_client

    payload = valid_payload()
    payload["email"] = "unauthorized@example.com"

    response = client.post(BASE_URL, json=payload)

    assert response.status_code == 422
    assert response.json()["error"]["code"] == "VALIDATION_ERROR"
