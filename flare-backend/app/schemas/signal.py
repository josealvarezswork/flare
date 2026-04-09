from pydantic import BaseModel
from datetime import datetime
from typing import Optional, Literal


class SignalResponse(BaseModel):
    id: str
    title: str
    score: int
    source: str
    source_url: Optional[str] = None
    time: str
    ai_summary: str

    class Config:
        from_attributes = True


class PredictionResponse(BaseModel):
    id: str
    title: str
    probability: int
    reasoning: str

    class Config:
        from_attributes = True


class FeedbackCreate(BaseModel):
    feedback: Literal["liked", "disliked"]
