from dataclasses import dataclass
from functools import lru_cache
from uuid import UUID

import jwt
from jwt import PyJWKClient
from jwt.exceptions import (
    InvalidTokenError,
    PyJWKClientConnectionError,
    PyJWKClientError,
)

from app.core.config import settings


class AuthenticationError(Exception):
    """Raised when an access token is invalid."""


class AuthenticationUnavailableError(Exception):
    """Raised when authentication verification is unavailable."""


@dataclass(frozen=True)
class AuthenticatedUser:
    user_id: UUID
    email: str


@lru_cache(maxsize=1)
def get_jwks_client() -> PyJWKClient:
    if not settings.SUPABASE_JWKS_URL:
        raise AuthenticationUnavailableError(
            "Authentication service is not configured."
        )

    return PyJWKClient(
        settings.SUPABASE_JWKS_URL,
        cache_jwk_set=True,
        lifespan=300,
        timeout=10,
    )


def verify_access_token(token: str) -> AuthenticatedUser:
    """Verify a Supabase access token and extract its identity."""

    if not token or not token.strip():
        raise AuthenticationError(
            "Access token is required."
        )

    if not settings.SUPABASE_URL:
        raise AuthenticationUnavailableError(
            "Authentication service is not configured."
        )

    issuer = (
        f"{settings.SUPABASE_URL.rstrip('/')}/auth/v1"
    )

    try:
        header = jwt.get_unverified_header(token)

        if header.get("alg") != "ES256":
            raise AuthenticationError(
                "Unsupported token signing algorithm."
            )

        if not isinstance(header.get("kid"), str) or not header["kid"]:
            raise AuthenticationError(
                "Invalid access token."
            )

        signing_key = (
            get_jwks_client()
            .get_signing_key_from_jwt(token)
        )

        payload = jwt.decode(
            token,
            signing_key.key,
            algorithms=["ES256"],
            audience=settings.SUPABASE_JWT_AUDIENCE,
            issuer=issuer,
            options={
                "require": [
                    "exp",
                    "iat",
                    "iss",
                    "aud",
                    "sub",
                ],
                "verify_signature": True,
                "verify_exp": True,
                "verify_iat": True,
                "verify_nbf": True,
                "verify_iss": True,
                "verify_aud": True,
            },
        )

        if payload.get("role") != "authenticated":
            raise AuthenticationError(
                "Invalid authentication role."
            )

        if payload.get("is_anonymous", False):
            raise AuthenticationError(
                "Anonymous authentication is not allowed."
            )

        user_id = UUID(payload["sub"])

        email = payload.get("email")

        if (
            not isinstance(email, str)
            or not email.strip()
            or len(email.strip()) > 254
        ):
            raise AuthenticationError(
                "A valid account email is required."
            )

        return AuthenticatedUser(
            user_id=user_id,
            email=email.strip(),
        )

    except PyJWKClientConnectionError as error:
        raise AuthenticationUnavailableError(
            "Authentication service is temporarily unavailable."
        ) from error

    except (
        InvalidTokenError,
        PyJWKClientError,
        ValueError,
        TypeError,
        KeyError,
    ) as error:
        raise AuthenticationError(
            "Invalid or expired access token."
        ) from error