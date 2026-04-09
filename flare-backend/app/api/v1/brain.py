from fastapi import APIRouter, HTTPException, Depends, BackgroundTasks
from typing import List
from uuid import uuid4
from datetime import datetime
import re

from app.schemas.reference import ReferenceCreate, ReferenceResponse
from app.api.v1.auth import get_current_user

router = APIRouter()

# In-memory reference storage (replace with database in production)
references_db: dict = {}


def parse_url(url: str) -> tuple[str, str]:
    """Parse URL to determine source type and extract name."""
    url_lower = url.lower()

    if "youtube.com" in url_lower or "youtu.be" in url_lower:
        # Extract channel name if possible
        match = re.search(r"youtube\.com/@?([^/\?]+)", url_lower)
        name = match.group(1) if match else "Canal YouTube"
        return "youtube", name

    elif "reddit.com" in url_lower:
        match = re.search(r"reddit\.com/r/([^/\?]+)", url_lower)
        name = f"r/{match.group(1)}" if match else "Subreddit"
        return "reddit", name

    elif "twitter.com" in url_lower or "x.com" in url_lower:
        match = re.search(r"(?:twitter|x)\.com/([^/\?]+)", url_lower)
        name = f"@{match.group(1)}" if match else "Cuenta X"
        return "twitter", name

    else:
        return "blog", url.split("/")[2] if "/" in url else url


async def process_reference(ref_id: str, user_id: str):
    """Background task to process and vectorize reference."""
    import asyncio
    # Simulate processing time
    await asyncio.sleep(3)

    # Update status
    if ref_id in references_db:
        references_db[ref_id]["status"] = "synced"
        references_db[ref_id]["synced_at"] = datetime.utcnow()

    # TODO: Implement actual processing:
    # 1. Fetch content from URL using appropriate service (YouTube, Reddit, etc.)
    # 2. Extract text content
    # 3. Generate embedding using vectorizer
    # 4. Store embedding in database
    # 5. Update user profile vector


@router.get("/references", response_model=List[ReferenceResponse])
async def get_references(current_user: dict = Depends(get_current_user)):
    """Get all references for the current user."""
    user_refs = [
        ReferenceResponse(
            id=ref["id"],
            name=ref["name"],
            url=ref["url"],
            source_type=ref["source_type"],
            status=ref["status"],
            synced_at=ref.get("synced_at"),
            created_at=ref["created_at"],
        )
        for ref in references_db.values()
        if ref["user_id"] == current_user["id"]
    ]
    return user_refs


@router.post("/references", response_model=ReferenceResponse)
async def add_reference(
    reference: ReferenceCreate,
    background_tasks: BackgroundTasks,
    current_user: dict = Depends(get_current_user),
):
    """Add a new reference URL."""
    source_type, name = parse_url(reference.url)

    ref_id = str(uuid4())
    new_ref = {
        "id": ref_id,
        "user_id": current_user["id"],
        "name": name,
        "url": reference.url,
        "source_type": source_type,
        "status": "syncing",
        "synced_at": None,
        "created_at": datetime.utcnow(),
        "vector": None,
    }

    references_db[ref_id] = new_ref

    # Start background processing
    background_tasks.add_task(process_reference, ref_id, current_user["id"])

    return ReferenceResponse(
        id=new_ref["id"],
        name=new_ref["name"],
        url=new_ref["url"],
        source_type=new_ref["source_type"],
        status=new_ref["status"],
        synced_at=new_ref["synced_at"],
        created_at=new_ref["created_at"],
    )


@router.delete("/references/{ref_id}")
async def delete_reference(ref_id: str, current_user: dict = Depends(get_current_user)):
    """Delete a reference."""
    if ref_id not in references_db:
        raise HTTPException(status_code=404, detail="Reference not found")

    ref = references_db[ref_id]
    if ref["user_id"] != current_user["id"]:
        raise HTTPException(status_code=403, detail="Not authorized")

    del references_db[ref_id]
    return {"message": "Reference deleted"}


@router.get("/references/{ref_id}/sync")
async def force_sync(
    ref_id: str,
    background_tasks: BackgroundTasks,
    current_user: dict = Depends(get_current_user),
):
    """Force re-sync of a reference."""
    if ref_id not in references_db:
        raise HTTPException(status_code=404, detail="Reference not found")

    ref = references_db[ref_id]
    if ref["user_id"] != current_user["id"]:
        raise HTTPException(status_code=403, detail="Not authorized")

    ref["status"] = "syncing"
    background_tasks.add_task(process_reference, ref_id, current_user["id"])

    return {"message": "Sync started"}
