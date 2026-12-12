from datetime import timedelta
from uuid import uuid4

import pytest
from fastapi.testclient import TestClient
from sqlalchemy.orm import Session

from app.api.dependencies import get_current_user
from app.core.security import AuthenticatedUser
from app.db.session import engine, get_db
from app.main import app
from app.models.retailer import Retailer
from app.services.inventory import today_ist


BASE = "/api/v1"


@pytest.fixture
def inventory_client():
    with engine.connect() as connection:
        transaction = connection.begin()

        users = [
            AuthenticatedUser(
                user_id=uuid4(),
                email=f"inventory-{uuid4().hex}@example.invalid",
            )
            for _ in range(2)
        ]

        previous_overrides = app.dependency_overrides.copy()

        try:
            with Session(
                bind=connection,
                join_transaction_mode="create_savepoint",
                expire_on_commit=False,
            ) as setup:
                for index, user in enumerate(users):
                    setup.add(
                        Retailer(
                            user_id=user.user_id,
                            owner_name=f"Synthetic Owner {index}",
                            store_name=f"Synthetic Store {index}",
                            email=user.email,
                            phone="9876543210",
                            city="Coimbatore",
                            pincode="641001",
                        )
                    )

                setup.commit()

            current = {"user": users[0]}

            def override_db():
                with Session(
                    bind=connection,
                    join_transaction_mode="create_savepoint",
                    expire_on_commit=False,
                    autoflush=False,
                ) as db:
                    yield db

            def override_user():
                return current["user"]

            app.dependency_overrides[get_db] = override_db

            app.dependency_overrides[
                get_current_user
            ] = override_user

            with TestClient(app) as client:
                yield client, current, users

        finally:
            app.dependency_overrides.clear()

            app.dependency_overrides.update(
                previous_overrides
            )

            if transaction.is_active:
                transaction.rollback()


def product_payload(sku="MILK-001"):
    return {
        "name": "Synthetic Milk",
        "sku": sku,
        "category": "Dairy",
        "unit": "Packet",
        "selling_price": "30.00",
        "reorder_level": 10,
    }


def create_product(client, sku="MILK-001"):
    response = client.post(
        f"{BASE}/products",
        json=product_payload(sku),
    )

    assert response.status_code == 201, response.text

    return response.json()["data"]


def create_batch(
    client,
    product_id,
    number,
    quantity,
    expiry_date,
):
    response = client.post(
        f"{BASE}/products/{product_id}/batches",
        json={
            "batch_number": number,
            "quantity": quantity,
            "cost_price": "20.00",
            "received_date": (
                today_ist() - timedelta(days=15)
            ).isoformat(),
            "expiry_date": (
                expiry_date.isoformat()
                if expiry_date is not None
                else None
            ),
        },
    )

    assert response.status_code == 201, response.text

    return response.json()["data"]


def test_inventory_requires_authentication():
    with TestClient(app) as client:
        response = client.get(f"{BASE}/products")

    assert response.status_code == 401


def test_product_management(inventory_client):
    client, current, users = inventory_client

    product = create_product(client, "milk-001")
    product_id = product["id"]

    assert product["sku"] == "MILK-001"
    assert product["total_quantity"] == 0
    assert product["low_stock"] is True

    duplicate = client.post(
        f"{BASE}/products",
        json=product_payload("MILK-001"),
    )

    assert duplicate.status_code == 409
    assert (
        duplicate.json()["error"]["code"]
        == "DUPLICATE_SKU"
    )

    search = client.get(
        f"{BASE}/products",
        params={"search": "milk"},
    )

    assert search.status_code == 200
    assert len(search.json()["data"]) == 1

    update = client.patch(
        f"{BASE}/products/{product_id}",
        json={
            "name": "Updated Synthetic Milk",
            "selling_price": "35.50",
        },
    )

    assert update.status_code == 200
    assert (
        update.json()["data"]["name"]
        == "Updated Synthetic Milk"
    )

    invalid = client.patch(
        f"{BASE}/products/{product_id}",
        json={"name": None},
    )

    assert invalid.status_code == 422

    injected = client.post(
        f"{BASE}/products",
        json={
            **product_payload("INJECTED-001"),
            "retailer_id": str(uuid4()),
        },
    )

    assert injected.status_code == 422

    # Another retailer must not see or edit this product.
    current["user"] = users[1]

    isolated = client.get(f"{BASE}/products")

    assert isolated.status_code == 200
    assert isolated.json()["data"] == []

    assert client.get(
        f"{BASE}/products/{product_id}"
    ).status_code == 404

    assert client.patch(
        f"{BASE}/products/{product_id}",
        json={"name": "Unauthorized update"},
    ).status_code == 404

    assert client.delete(
        f"{BASE}/products/{product_id}"
    ).status_code == 404

    # Same SKU is allowed in another retailer account.
    other_product = create_product(
        client,
        "MILK-001",
    )

    assert other_product["id"] != product_id

    current["user"] = users[0]

    archived = client.delete(
        f"{BASE}/products/{product_id}"
    )

    assert archived.status_code == 200
    assert archived.json()["data"]["is_active"] is False

    active = client.get(f"{BASE}/products")

    assert active.json()["data"] == []

    all_products = client.get(
        f"{BASE}/products",
        params={"include_archived": "true"},
    )

    assert len(all_products.json()["data"]) == 1

    assert client.patch(
        f"{BASE}/products/{product_id}",
        json={"name": "Archived update"},
    ).status_code == 409


def test_expiry_and_stock_management(inventory_client):
    client, current, users = inventory_client
    product = create_product(client)
    product_id = product["id"]
    today = today_ist()

    expired = create_batch(
        client,
        product_id,
        "EXPIRED-001",
        2,
        today - timedelta(days=1),
    )

    near = create_batch(
        client,
        product_id,
        "NEAR-001",
        4,
        today + timedelta(days=3),
    )

    safe = create_batch(
        client,
        product_id,
        "SAFE-001",
        8,
        today + timedelta(days=30),
    )

    non_perishable = create_batch(
        client,
        product_id,
        "NONPERISHABLE-001",
        3,
        None,
    )

    assert expired["expiry_status"] == "EXPIRED"
    assert near["expiry_status"] == "NEAR_EXPIRY"
    assert safe["expiry_status"] == "SAFE"
    assert (
        non_perishable["expiry_status"]
        == "NON_PERISHABLE"
    )

    summary = client.get(
        f"{BASE}/products/{product_id}"
    ).json()["data"]

    assert summary["batch_count"] == 4
    assert summary["total_quantity"] == 17
    assert summary["expired_quantity"] == 2
    assert summary["near_expiry_quantity"] == 4
    assert summary["safe_quantity"] == 11
    assert summary["available_quantity"] == 15
    assert summary["low_stock"] is False

    batch_id = safe["id"]

    # A direct batch edit must not bypass movement history.
    assert client.patch(
        f"{BASE}/batches/{batch_id}",
        json={"quantity": 500},
    ).status_code == 422

    # Reject a negative resulting quantity.
    invalid_adjustment = client.post(
        f"{BASE}/batches/{batch_id}/adjustments",
        json={
            "quantity_change": -9,
            "reason": "Rejected synthetic adjustment",
        },
    )

    assert invalid_adjustment.status_code == 409

    valid_adjustment = client.post(
        f"{BASE}/batches/{batch_id}/adjustments",
        json={
            "quantity_change": -8,
            "reason": "Synthetic stock correction",
        },
    )

    assert valid_adjustment.status_code == 200
    assert valid_adjustment.json()["data"]["quantity"] == 0

    history = client.get(
        f"{BASE}/batches/{batch_id}/movements"
    )

    assert history.status_code == 200

    movements = history.json()["data"]

    assert len(movements) == 2

    assert {
        movement["movement_type"]
        for movement in movements
    } == {"RECEIPT", "ADJUSTMENT"}

    assert sum(
        movement["quantity_change"]
        for movement in movements
    ) == 0

    updated_summary = client.get(
        f"{BASE}/products/{product_id}"
    ).json()["data"]

    assert updated_summary["available_quantity"] == 7
    assert updated_summary["low_stock"] is True

    updated_batch = client.patch(
        f"{BASE}/batches/{near['id']}",
        json={"expiry_date": None},
    )

    assert updated_batch.status_code == 200
    assert (
        updated_batch.json()["data"]["expiry_status"]
        == "NON_PERISHABLE"
    )

    # Cannot hide stock by archiving a non-empty product.
    assert client.delete(
        f"{BASE}/products/{product_id}"
    ).status_code == 409

    # Verify batch and movement isolation.
    current["user"] = users[1]

    assert client.get(
        f"{BASE}/products/{product_id}/batches"
    ).status_code == 404

    assert client.post(
        f"{BASE}/products/{product_id}/batches",
        json={
            "batch_number": "UNAUTHORIZED",
            "quantity": 1,
            "cost_price": "10.00",
            "received_date": today.isoformat(),
        },
    ).status_code == 404

    assert client.patch(
        f"{BASE}/batches/{batch_id}",
        json={"cost_price": "1.00"},
    ).status_code == 404

    assert client.post(
        f"{BASE}/batches/{batch_id}/adjustments",
        json={
            "quantity_change": 100,
            "reason": "Unauthorized adjustment",
        },
    ).status_code == 404

    assert client.get(
        f"{BASE}/batches/{batch_id}/movements"
    ).status_code == 404


def test_batch_validation(inventory_client):
    client, _, _ = inventory_client

    product = create_product(client)
    product_id = product["id"]
    today = today_ist()

    batch = create_batch(
        client,
        product_id,
        "VALID-001",
        5,
        today + timedelta(days=7),
    )

    assert batch["expiry_status"] == "NEAR_EXPIRY"

    duplicate = client.post(
        f"{BASE}/products/{product_id}/batches",
        json={
            "batch_number": "VALID-001",
            "quantity": 2,
            "cost_price": "10.00",
            "received_date": today.isoformat(),
        },
    )

    assert duplicate.status_code == 409

    invalid_dates = client.post(
        f"{BASE}/products/{product_id}/batches",
        json={
            "batch_number": "INVALID-001",
            "quantity": 2,
            "cost_price": "10.00",
            "received_date": today.isoformat(),
            "expiry_date": (
                today - timedelta(days=1)
            ).isoformat(),
        },
    )

    assert invalid_dates.status_code == 422

    invalid_quantity = client.post(
        f"{BASE}/products/{product_id}/batches",
        json={
            "batch_number": "INVALID-002",
            "quantity": -1,
            "cost_price": "10.00",
            "received_date": today.isoformat(),
        },
    )

    assert invalid_quantity.status_code == 422

    zero_adjustment = client.post(
        f"{BASE}/batches/{batch['id']}/adjustments",
        json={
            "quantity_change": 0,
            "reason": "Invalid zero adjustment",
        },
    )

    assert zero_adjustment.status_code == 422