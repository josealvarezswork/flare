from typing import List, Optional
import numpy as np
from openai import OpenAI

from app.config import settings


class VectorizerService:
    """Service for generating and comparing text embeddings using OpenAI."""

    def __init__(self):
        self.client = None
        self.model = settings.embedding_model

    def _get_client(self) -> OpenAI:
        """Lazy initialization of OpenAI client."""
        if self.client is None:
            if not settings.openai_api_key:
                raise ValueError("OpenAI API key not configured")
            self.client = OpenAI(api_key=settings.openai_api_key)
        return self.client

    async def embed_text(self, text: str) -> List[float]:
        """Generate embedding for a single text."""
        client = self._get_client()
        # Truncate text to avoid token limits
        truncated_text = text[:8000]
        response = client.embeddings.create(
            input=truncated_text,
            model=self.model
        )
        return response.data[0].embedding

    async def embed_batch(self, texts: List[str]) -> List[List[float]]:
        """Generate embeddings for multiple texts."""
        client = self._get_client()
        truncated_texts = [t[:8000] for t in texts]
        response = client.embeddings.create(
            input=truncated_texts,
            model=self.model
        )
        return [d.embedding for d in response.data]

    def cosine_similarity(self, vec1: List[float], vec2: List[float]) -> float:
        """Calculate cosine similarity between two vectors."""
        a = np.array(vec1)
        b = np.array(vec2)
        return float(np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b)))

    def calculate_match_score(
        self,
        user_vector: List[float],
        content_vector: List[float]
    ) -> int:
        """Convert cosine similarity to a 0-100 match score."""
        similarity = self.cosine_similarity(user_vector, content_vector)
        # Normalize to 0-100 range (similarity typically 0.5-0.9)
        score = int((similarity - 0.5) * 250)
        return max(0, min(100, score))


# Global instance
vectorizer = VectorizerService()
