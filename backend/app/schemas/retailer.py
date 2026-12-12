from datetime import datetime
from typing import Annotated
from uuid import UUID

from pydantic import (
    BaseModel,
    ConfigDict,
    StringConstraints,
    model_validator,
)


OwnerName = Annotated[
    str,
    StringConstraints(
        strip_whitespace=True,
        min_length=2,
        max_length=100,
    ),
]

StoreName = Annotated[
    str,
    StringConstraints(
        strip_whitespace=True,
        min_length=2,
        max_length=150,
    ),
]

PhoneNumber = Annotated[
    str,
    StringConstraints(
        strip_whitespace=True,
        pattern=r"^[6-9][0-9]{9}$",
    ),
]

CityName = Annotated[
    str,
    StringConstraints(
        strip_whitespace=True,
        min_length=2,
        max_length=100,
    ),
]

Pincode = Annotated[
    str,
    StringConstraints(
        strip_whitespace=True,
        pattern=r"^[1-9][0-9]{5}$",
    ),
]


class RetailerCreate(BaseModel):
    model_config = ConfigDict(
        extra="forbid",
    )

    owner_name: OwnerName
    store_name: StoreName
    phone: PhoneNumber
    city: CityName
    pincode: Pincode


class RetailerUpdate(BaseModel):
    model_config = ConfigDict(
        extra="forbid",
    )

    owner_name: OwnerName | None = None
    store_name: StoreName | None = None
    phone: PhoneNumber | None = None
    city: CityName | None = None
    pincode: Pincode | None = None

    @model_validator(mode="after")
    def validate_update(self):
        if not self.model_fields_set:
            raise ValueError(
                "At least one field must be provided."
            )

        for field in self.model_fields_set:
            if getattr(self, field) is None:
                raise ValueError(
                    f"{field} cannot be null."
                )

        return self


class RetailerResponse(BaseModel):
    model_config = ConfigDict(
        from_attributes=True,
    )

    id: UUID
    user_id: UUID
    owner_name: str
    store_name: str
    email: str
    phone: str
    city: str
    pincode: str
    created_at: datetime