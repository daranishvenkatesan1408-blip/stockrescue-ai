from typing import Annotated

from fastapi import Depends, HTTPException, status
from fastapi.security import (
    HTTPAuthorizationCredentials,
    HTTPBearer,
)

from app.core.security import (
    AuthenticatedUser,
    AuthenticationError,
    AuthenticationUnavailableError,
    verify_access_token,
)


bearer_scheme = HTTPBearer(
    auto_error=False,
    scheme_name="Supabase Bearer Token",
    description="Supabase authenticated user access token",
)


def get_current_user(
    credentials: Annotated[
        HTTPAuthorizationCredentials | None,
        Depends(bearer_scheme),
    ],
) -> AuthenticatedUser:
    """Return the verified authenticated user."""

    if credentials is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail={
                "code": "AUTHENTICATION_REQUIRED",
                "message": "Authentication is required.",
            },
            headers={
                "WWW-Authenticate": "Bearer",
            },
        )

    if credentials.scheme.lower() != "bearer":
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail={
                "code": "INVALID_AUTHENTICATION_SCHEME",
                "message": "Bearer authentication is required.",
            },
            headers={
                "WWW-Authenticate": "Bearer",
            },
        )

    try:
        return verify_access_token(
            credentials.credentials
        )

    except AuthenticationError as error:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail={
                "code": "INVALID_ACCESS_TOKEN",
                "message": "Invalid or expired access token.",
            },
            headers={
                "WWW-Authenticate": "Bearer",
            },
        ) from error

    except AuthenticationUnavailableError as error:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail={
                "code": "AUTHENTICATION_UNAVAILABLE",
                "message": (
                    "Authentication service is temporarily "
                    "unavailable. Please try again."
                ),
            },
        ) from error


CurrentUser = Annotated[
    AuthenticatedUser,
    Depends(get_current_user),
]