from fastapi import APIRouter

from app.api.v1 import auth, brain, signals, graph

api_router = APIRouter()

api_router.include_router(auth.router, prefix="/auth", tags=["auth"])
api_router.include_router(brain.router, prefix="/brain", tags=["brain"])
api_router.include_router(signals.router, prefix="/signals", tags=["signals"])
api_router.include_router(graph.router, prefix="/graph", tags=["graph"])
