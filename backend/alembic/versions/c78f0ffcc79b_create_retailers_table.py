"""create retailers table

Revision ID: c78f0ffcc79b
Revises: 1ae221edc41c
Create Date: 2026-12-12 13:09:30.228351

"""

from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


revision: str = "c78f0ffcc79b"
down_revision: Union[str, Sequence[str], None] = "1ae221edc41c"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Create retailers table with database access restrictions."""

    op.create_table(
        "retailers",
        sa.Column(
            "id",
            sa.Uuid(),
            nullable=False,
        ),
        sa.Column(
            "user_id",
            sa.Uuid(),
            nullable=False,
        ),
        sa.Column(
            "owner_name",
            sa.String(length=100),
            nullable=False,
        ),
        sa.Column(
            "store_name",
            sa.String(length=150),
            nullable=False,
        ),
        sa.Column(
            "email",
            sa.String(length=254),
            nullable=False,
        ),
        sa.Column(
            "phone",
            sa.String(length=10),
            nullable=False,
        ),
        sa.Column(
            "city",
            sa.String(length=100),
            nullable=False,
        ),
        sa.Column(
            "pincode",
            sa.String(length=6),
            nullable=False,
        ),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            server_default=sa.text("now()"),
            nullable=False,
        ),
        sa.CheckConstraint(
            "phone ~ '^[6-9][0-9]{9}$'",
            name="ck_retailers_phone",
        ),
        sa.CheckConstraint(
            "pincode ~ '^[1-9][0-9]{5}$'",
            name="ck_retailers_pincode",
        ),
        sa.PrimaryKeyConstraint("id"),
        sa.UniqueConstraint("user_id"),
    )

    # Enable Row Level Security.
    op.execute(
        "ALTER TABLE public.retailers "
        "ENABLE ROW LEVEL SECURITY"
    )

    # Prevent direct access through Supabase API roles.
    op.execute(
        "REVOKE ALL PRIVILEGES ON TABLE public.retailers "
        "FROM PUBLIC, anon, authenticated, service_role"
    )


def downgrade() -> None:
    """Remove retailers table."""

    op.drop_table("retailers")