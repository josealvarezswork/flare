from fastapi import APIRouter, HTTPException, Depends
from typing import List

from app.schemas.node import NodeResponse, EdgeResponse
from app.api.v1.auth import get_current_user

router = APIRouter()

# Mock data for graph (replace with database in production)
mock_nodes = [
    {"id": "1", "label": "Vision Pro UI", "x": 50, "y": 35, "heat": "high", "type": "core"},
    {"id": "2", "label": "Spatial Computing", "x": 20, "y": 50, "heat": "medium", "type": "node"},
    {"id": "3", "label": "SwiftUI", "x": 80, "y": 45, "heat": "low", "type": "node"},
    {"id": "4", "label": "AI Avatars", "x": 35, "y": 70, "heat": "high", "type": "node"},
    {"id": "5", "label": "Unreal Engine 5", "x": 70, "y": 75, "heat": "medium", "type": "node"},
]

mock_edges = [
    {"from_node": "1", "to_node": "2"},
    {"from_node": "1", "to_node": "3"},
    {"from_node": "2", "to_node": "4"},
    {"from_node": "4", "to_node": "5"},
]


@router.get("/nodes", response_model=List[NodeResponse])
async def get_nodes(current_user: dict = Depends(get_current_user)):
    """Get all nodes for the user's Synapse graph."""
    # TODO: Implement real node retrieval based on user profile
    return [NodeResponse(**n) for n in mock_nodes]


@router.get("/edges", response_model=List[EdgeResponse])
async def get_edges(current_user: dict = Depends(get_current_user)):
    """Get all edges for the user's Synapse graph."""
    # TODO: Implement real edge retrieval based on user profile
    return [EdgeResponse(**e) for e in mock_edges]


@router.get("/node/{node_id}", response_model=NodeResponse)
async def get_node_detail(node_id: str, current_user: dict = Depends(get_current_user)):
    """Get detailed information about a specific node."""
    node = next((n for n in mock_nodes if n["id"] == node_id), None)
    if node is None:
        raise HTTPException(status_code=404, detail="Node not found")
    return NodeResponse(**node)
