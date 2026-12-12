
from sqlalchemy import create_engine, text
from sqlalchemy.engine import make_url

from app.core.config import settings


def check_connection() -> bool:
    if not settings.DATABASE_URL:
        print("FAILED: Database URL is not configured.")
        return False

    engine = None
    url = None

    try:
        url = make_url(settings.DATABASE_URL)

        print("Connecting to Supabase PostgreSQL...")

        engine = create_engine(
            url,
            pool_pre_ping=True,
            connect_args={"connect_timeout": 10},
        )

        with engine.connect() as connection:
            result = connection.execute(
                text("SELECT 1")
            ).scalar_one()

            database = connection.execute(
                text("SELECT current_database()")
            ).scalar_one()

            version = connection.execute(
                text("SHOW server_version")
            ).scalar_one()

            if result != 1:
                print("Database connection: FAILED")
                return False

            print("Database connection: SUCCESS")
            print(f"Connection test: {result}")
            print(f"Database name: {database}")
            print(f"PostgreSQL version: {version}")

        return True

    except Exception as error:
        print("Database connection: FAILED")
        print(f"Error type: {type(error).__name__}")

        original_error = getattr(error, "orig", error)
        message = str(original_error)

        message = message.replace(
            settings.DATABASE_URL, "[REDACTED URL]"
        )

        if url is not None and url.password:
            message = message.replace(
                url.password, "[REDACTED]"
            )

        print(f"Error details: {message}")

        return False

    finally:
        if engine is not None:
            engine.dispose()


def test_connection():
    assert check_connection(), "Database connection test failed."


if __name__ == "__main__":
    raise SystemExit(0 if check_connection() else 1)
