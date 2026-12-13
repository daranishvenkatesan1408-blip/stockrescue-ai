"""Create sales table with historical financial snapshots.

Revision ID: f4a8c2d19b70
Revises: e1be387f738d
"""

from alembic import op
import sqlalchemy as sa


revision = "f4a8c2d19b70"
down_revision = "e1be387f738d"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "sales",
        sa.Column("id", sa.Uuid(), nullable=False),
        sa.Column("retailer_id", sa.Uuid(), nullable=False),
        sa.Column("product_id", sa.Uuid(), nullable=False),
        sa.Column("product_name", sa.String(150), nullable=False),
        sa.Column("product_sku", sa.String(60), nullable=False),
        sa.Column("quantity", sa.Integer(), nullable=False),
        sa.Column("unit_price", sa.Numeric(12, 2), nullable=False),
        sa.Column("total_revenue", sa.Numeric(22, 2), nullable=False),
        sa.Column("total_cost", sa.Numeric(22, 2), nullable=False),
        sa.Column(
            "sold_at", sa.DateTime(timezone=True),
            server_default=sa.text("now()"), nullable=False,
        ),
        sa.CheckConstraint("quantity > 0", name="ck_sales_quantity"),
        sa.CheckConstraint("unit_price >= 0", name="ck_sales_unit_price"),
        sa.CheckConstraint("total_cost >= 0", name="ck_sales_total_cost"),
        sa.CheckConstraint(
            "total_revenue = quantity * unit_price",
            name="ck_sales_total_revenue",
        ),
        sa.ForeignKeyConstraint(["retailer_id"], ["retailers.id"], ondelete="RESTRICT"),
        sa.ForeignKeyConstraint(["product_id"], ["products.id"], ondelete="RESTRICT"),
        sa.PrimaryKeyConstraint("id"),
    )

    for column in ("retailer_id", "product_id", "sold_at"):
        op.create_index(
            op.f(f"ix_sales_{column}"), "sales", [column], unique=False,
        )

    op.execute("ALTER TABLE public.sales ENABLE ROW LEVEL SECURITY")
    op.execute(
        "REVOKE ALL PRIVILEGES ON TABLE public.sales "
        "FROM PUBLIC, anon, authenticated, service_role"
    )


def downgrade() -> None:
    for column in ("retailer_id", "product_id", "sold_at"):
        op.drop_index(op.f(f"ix_sales_{column}"), table_name="sales")

    op.drop_table("sales")
