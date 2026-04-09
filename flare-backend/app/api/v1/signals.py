from fastapi import APIRouter, HTTPException, Depends
from typing import List
from uuid import uuid4

from app.schemas.signal import SignalResponse, PredictionResponse, FeedbackCreate
from app.api.v1.auth import get_current_user

router = APIRouter()

# Mock data for signals (replace with database + real scraping in production)
mock_signals = [
    {
        "id": "1",
        "title": "Tutoriales de interfaces espaciales explotando en TikTok",
        "score": 98,
        "source": "TikTok",
        "source_url": "https://tiktok.com/tag/visionos",
        "time": "hace 2h",
        "ai_summary": "Los vídeos bajo el hashtag #VisionOS están teniendo un ratio de finalización inusual. La audiencia pide tutoriales en Swift. Ángulo recomendado: \"Crea tu primera app espacial en 5 min\".",
    },
    {
        "id": "2",
        "title": "Debate en Reddit sobre el uso de Cursor AI vs Copilot",
        "score": 92,
        "source": "Reddit",
        "source_url": "https://reddit.com/r/programming",
        "time": "hace 5h",
        "ai_summary": "Post viral en r/programming debatiendo si Cursor reemplazará a VSCode. Muchas dudas sin resolver. Ángulo recomendado: Comparativa honesta de ambas herramientas en un proyecto real.",
    },
    {
        "id": "3",
        "title": "Nuevos assets de UE5 gratis creando tendencia",
        "score": 85,
        "source": "X",
        "source_url": "https://x.com/UnrealEngine",
        "time": "hace 8h",
        "ai_summary": "Epic Games acaba de liberar assets que la comunidad está usando para hacer cinemáticas fotorrealistas. Alto potencial para un video recopilatorio de recursos.",
    },
]

mock_predictions = [
    {
        "id": "1",
        "title": "Integración de IA en motores de físicas para videojuegos",
        "probability": 78,
        "reasoning": "Fuerte conexión emergente entre \"Unreal Engine 5\" y \"AI Avatars\" en tu Synapse.",
    },
    {
        "id": "2",
        "title": "Nuevos frameworks declarativos para VisionOS",
        "probability": 65,
        "reasoning": "Basado en el crecimiento estable de \"Vision Pro UI\" y maduración de \"SwiftUI\".",
    },
]


@router.get("", response_model=List[SignalResponse])
async def get_signals(current_user: dict = Depends(get_current_user)):
    """Get active signals for the current user."""
    # TODO: Implement real signal matching based on user profile vector
    return [SignalResponse(**s) for s in mock_signals]


@router.get("/predictions", response_model=List[PredictionResponse])
async def get_predictions(current_user: dict = Depends(get_current_user)):
    """Get predictions based on user's Synapse."""
    # TODO: Implement real prediction logic based on graph analysis
    return [PredictionResponse(**p) for p in mock_predictions]


@router.get("/{signal_id}", response_model=SignalResponse)
async def get_signal_detail(signal_id: str, current_user: dict = Depends(get_current_user)):
    """Get detailed information about a specific signal."""
    signal = next((s for s in mock_signals if s["id"] == signal_id), None)
    if signal is None:
        raise HTTPException(status_code=404, detail="Signal not found")
    return SignalResponse(**signal)


@router.post("/{signal_id}/feedback")
async def submit_feedback(
    signal_id: str,
    feedback: FeedbackCreate,
    current_user: dict = Depends(get_current_user),
):
    """Submit feedback for a signal (thumbs up/down)."""
    # TODO: Implement feedback logic:
    # 1. Store feedback in database
    # 2. Adjust user profile vector based on feedback
    # 3. Update graph node weights

    return {
        "message": "Feedback received",
        "signal_id": signal_id,
        "feedback": feedback.feedback,
    }
