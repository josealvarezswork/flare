"""YouTube Data API service for fetching channel info and video transcripts."""

from typing import Optional, List, Dict, Any
from googleapiclient.discovery import build
from googleapiclient.errors import HttpError

from app.config import settings


class YouTubeService:
    """Service for interacting with YouTube Data API v3."""

    def __init__(self):
        self._youtube = None

    def _get_client(self):
        """Lazy initialization of YouTube API client."""
        if self._youtube is None:
            if not settings.youtube_api_key:
                raise ValueError("YouTube API key not configured")
            self._youtube = build('youtube', 'v3', developerKey=settings.youtube_api_key)
        return self._youtube

    def extract_channel_id(self, url: str) -> Optional[str]:
        """Extract channel ID from various YouTube URL formats."""
        import re

        patterns = [
            r'youtube\.com/channel/([^/\?]+)',
            r'youtube\.com/@([^/\?]+)',
            r'youtube\.com/c/([^/\?]+)',
            r'youtube\.com/user/([^/\?]+)',
        ]

        for pattern in patterns:
            match = re.search(pattern, url)
            if match:
                identifier = match.group(1)
                # If it's a handle (@username), we need to resolve it
                if '@' not in pattern and 'channel/' not in pattern:
                    return self._resolve_channel_id(identifier)
                elif 'channel/' in pattern:
                    return identifier
                else:
                    return self._resolve_channel_id(identifier)

        return None

    def _resolve_channel_id(self, identifier: str) -> Optional[str]:
        """Resolve a username/handle to a channel ID."""
        try:
            youtube = self._get_client()
            # Try searching by handle
            request = youtube.search().list(
                part="snippet",
                q=identifier,
                type="channel",
                maxResults=1
            )
            response = request.execute()

            if response.get('items'):
                return response['items'][0]['snippet']['channelId']
            return None
        except HttpError:
            return None

    async def get_channel_info(self, channel_id: str) -> Optional[Dict[str, Any]]:
        """Get basic channel information."""
        try:
            youtube = self._get_client()
            request = youtube.channels().list(
                part="snippet,statistics",
                id=channel_id
            )
            response = request.execute()

            if not response.get('items'):
                return None

            channel = response['items'][0]
            return {
                'id': channel['id'],
                'title': channel['snippet']['title'],
                'description': channel['snippet'].get('description', ''),
                'subscriber_count': int(channel['statistics'].get('subscriberCount', 0)),
                'video_count': int(channel['statistics'].get('videoCount', 0)),
                'thumbnail': channel['snippet']['thumbnails']['default']['url'],
            }
        except HttpError as e:
            print(f"YouTube API error: {e}")
            return None

    async def get_recent_videos(
        self,
        channel_id: str,
        max_results: int = 10
    ) -> List[Dict[str, Any]]:
        """Get recent videos from a channel."""
        try:
            youtube = self._get_client()
            request = youtube.search().list(
                part="snippet",
                channelId=channel_id,
                order="date",
                maxResults=max_results,
                type="video"
            )
            response = request.execute()

            videos = []
            for item in response.get('items', []):
                videos.append({
                    'id': item['id']['videoId'],
                    'title': item['snippet']['title'],
                    'description': item['snippet'].get('description', ''),
                    'published_at': item['snippet']['publishedAt'],
                    'thumbnail': item['snippet']['thumbnails']['default']['url'],
                })
            return videos
        except HttpError as e:
            print(f"YouTube API error: {e}")
            return []

    async def get_video_transcript(self, video_id: str) -> Optional[str]:
        """Get video transcript using youtube-transcript-api."""
        try:
            from youtube_transcript_api import YouTubeTranscriptApi

            transcript_list = YouTubeTranscriptApi.get_transcript(video_id)
            return " ".join([entry['text'] for entry in transcript_list])
        except Exception as e:
            print(f"Transcript error for {video_id}: {e}")
            return None

    async def get_channel_content_for_vectorization(
        self,
        channel_id: str,
        max_videos: int = 5
    ) -> str:
        """
        Get combined text content from a channel for vectorization.
        Includes channel description and recent video transcripts.
        """
        content_parts = []

        # Get channel info
        channel_info = await self.get_channel_info(channel_id)
        if channel_info:
            content_parts.append(f"Channel: {channel_info['title']}")
            if channel_info['description']:
                content_parts.append(channel_info['description'])

        # Get recent videos and their transcripts
        videos = await self.get_recent_videos(channel_id, max_videos)
        for video in videos:
            content_parts.append(f"Video: {video['title']}")
            transcript = await self.get_video_transcript(video['id'])
            if transcript:
                # Limit transcript length
                content_parts.append(transcript[:2000])

        return "\n\n".join(content_parts)


# Global instance
youtube_service = YouTubeService()
