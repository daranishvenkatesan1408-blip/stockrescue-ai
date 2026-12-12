"""create inventory management tables

Revision ID: e1be387f738d
Revises: c78f0ffcc79b
Create Date: 2026-12-12 21:09:06.115072

"""

from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


revision: str = "e1be387f738d"
down_revision: Union[str, Sequence[str], None] = "c78f0ffcc79b"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Create inventory tables with database access restrictions."""

    # Products
    op.create_table(
        "products",
        sa.Column("id", sa.Uuid(), nullable=False),
        sa.Column("retailer_id", sa.Uuid(), nullable=False),
        sa.Column("name", sa.String(length=150), nullable=False),
        sa.Column("sku", sa.String(length=60), nullable=False),
        sa.Column("category", sa.String(length=100), nullable=False),
        sa.Column("unit", sa.String(length=30), nullable=False),
        sa.Column(
            "selling_price",
            sa.Numeric(precision=12, scale=2),
            nullable=False,
        ),
        sa.Column(
            "reorder_level",
            sa.Integer(),
            server_default="0",
            nullable=False,
        ),
        sa.Column(
            "is_active",
            sa.Boolean(),
            server_default=sa.text("true"),
            nullable=False,
        ),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            server_default=sa.text("now()"),
            nullable=False,
        ),
        sa.Column(
            "updated_at",
            sa.DateTime(timezone=True),
            server_default=sa.text("now()"),
            nullable=False,
        ),
        sa.CheckConstraint(
            "length(trim(name)) > 0",
            name="ck_products_name",
        ),
        sa.CheckConstraint(
            "length(trim(sku)) > 0 AND sku = upper(trim(sku))",
            name="ck_products_sku",
        ),
        sa.CheckConstraint(
            "reorder_level >= 0",
            name="ck_products_reorder_level",
        ),
        sa.CheckConstraint(
            "selling_price >= 0",
            name="ck_products_selling_price",
        ),
        sa.ForeignKeyConstraint(
            ["retailer_id"],
            ["retailers.id"],
            ondelete="RESTRICT",
        ),
        sa.PrimaryKeyConstraint("id"),
        sa.UniqueConstraint(
            "retailer_id",
            "sku",
            name="uq_products_retailer_sku",
        ),
    )

    op.create_index(
        op.f("ix_products_retailer_id"),
        "products",
        ["retailer_id"],
        unique=False,
    )

    # Inventory batches
    op.create_table(
        "inventory_batches",
        sa.Column("id", sa.Uuid(), nullable=False),
        sa.Column("product_id", sa.Uuid(), nullable=False),
        sa.Column(
            "batch_number",
            sa.String(length=80),
            nullable=False,
        ),
        sa.Column(
            "quantity",
            sa.Integer(),
            server_default="0",
            nullable=False,
        ),
        sa.Column(
            "cost_price",
            sa.Numeric(precision=12, scale=2),
            nullable=False,
        ),
        sa.Column(
            "received_date",
            sa.Date(),
            nullable=False,
        ),
        sa.Column(
            "expiry_date",
            sa.Date(),
            nullable=True,
        ),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            server_default=sa.text("now()"),
            nullable=False,
        ),
        sa.CheckConstraint(
            "cost_price >= 0",
            name="ck_batches_cost_price",
        ),
        sa.CheckConstraint(
            "expiry_date IS NULL OR expiry_date >= received_date",
            name="ck_batches_expiry_date",
        ),
        sa.CheckConstraint(
            "length(trim(batch_number)) > 0",
            name="ck_batches_number",
        ),
        sa.CheckConstraint(
            "quantity >= 0",
            name="ck_batches_quantity",
        ),
        sa.ForeignKeyConstraint(
            ["product_id"],
            ["products.id"],
            ondelete="RESTRICT",
        ),
        sa.PrimaryKeyConstraint("id"),
        sa.UniqueConstraint(
            "product_id",
            "batch_number",
            name="uq_batches_product_number",
        ),
    )

    op.create_index(
        op.f("ix_inventory_batches_expiry_date"),
        "inventory_batches",
        ["expiry_date"],
        unique=False,
    )

    op.create_index(
        op.f("ix_inventory_batches_product_id"),
        "inventory_batches",
        ["product_id"],
        unique=False,
    )

    # Stock movement history
    op.create_table(
        "stock_movements",
        sa.Column("id", sa.Uuid(), nullable=False),
        sa.Column("batch_id", sa.Uuid(), nullable=False),
        sa.Column(
            "movement_type",
            sa.String(length=20),
            nullable=False,
        ),
        sa.Column(
            "quantity_change",
            sa.Integer(),
            nullable=False,
        ),
        sa.Column(
            "reference_id",
            sa.Uuid(),
            nullable=True,
        ),
        sa.Column(
            "reason",
            sa.String(length=255),
            nullable=False,
        ),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            server_default=sa.text("now()"),
            nullable=False,
        ),
        sa.CheckConstraint(
            "(movement_type = 'RECEIPT' AND quantity_change > 0)"
            " OR (movement_type = 'SALE' AND quantity_change < 0)"
            " OR movement_type = 'ADJUSTMENT'",
            name="ck_movements_direction",
        ),
        sa.CheckConstraint(
            "movement_type IN ('RECEIPT', 'ADJUSTMENT', 'SALE')",
            name="ck_movements_type",
        ),
        sa.CheckConstraint(
            "length(trim(reason)) > 0",
            name="ck_movements_reason",
        ),
        sa.CheckConstraint(
            "quantity_change <> 0",
            name="ck_movements_quantity",
        ),
        sa.ForeignKeyConstraint(
            ["batch_id"],
            ["inventory_batches.id"],
            ondelete="RESTRICT",
        ),
        sa.PrimaryKeyConstraint("id"),
    )

    op.create_index(
        op.f("ix_stock_movements_batch_id"),
        "stock_movements",
        ["batch_id"],
        unique=False,
    )

    # Enable RLS and block direct Supabase API-role access.
    for table in (
        "products",
        "inventory_batches",
        "stock_movements",
    ):
        op.execute(
            f"ALTER TABLE public.{table} "
            "ENABLE ROW LEVEL SECURITY"
        )

        op.execute(
            f"REVOKE ALL PRIVILEGES ON TABLE public.{table} "
            "FROM PUBLIC, anon, authenticated, service_role"
        )


def downgrade() -> None:
    """Remove inventory tables in dependency-safe order."""

    op.drop_index(
        op.f("ix_stock_movements_batch_id"),
        table_name="stock_movements",
    )
    op.drop_table("stock_movements")

    op.drop_index(
        op.f("ix_inventory_batches_product_id"),
        table_name="inventory_batches",
    )
    op.drop_index(
        op.f("ix_inventory_batches_expiry_date"),
        table_name="inventory_batches",
    )
    op.drop_table("inventory_batches")

    op.drop_index(
        op.f("ix_products_retailer_id"),
        table_name="products",
    )
    op.drop_table("products")