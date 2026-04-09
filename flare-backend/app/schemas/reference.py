from pydantic import BaseModel, HttpUrl
from datetime import datetime
from typing import Optional, Literal


class ReferenceCreate(BaseModel):
    url: str


class ReferenceResponse(BaseModel):
    id: str
    name: str
    url: str
    source_type: Literal["youtube", "reddit", "twitter", "blog"]
    status: Literal["synced", "syncing", "pending", "error"]
    synced_at: Optional[datetime] = None
    created_at: datetime

    class Config:
        from_attributes = True
