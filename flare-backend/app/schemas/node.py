from pydantic import BaseModel
from typing import Literal


class NodeResponse(BaseModel):
    id: str
    label: str
    x: float
    y: float
    heat: Literal["high", "medium", "low"]
    type: Literal["core", "node"]

    class Config:
        from_attributes = True


class EdgeResponse(BaseModel):
    from_node: str
    to_node: str

    class Config:
        from_attributes = True
