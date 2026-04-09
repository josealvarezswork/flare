"""Reddit API service for fetching subreddit posts and trends."""

from typing import Optional, List, Dict, Any
from datetime import datetime, timedelta

from app.config import settings


class RedditService:
    """Service for interacting with Reddit API via PRAW."""

    def __init__(self):
        self._reddit = None

    def _get_client(self):
        """Lazy initialization of Reddit client."""
        if self._reddit is None:
            import praw

            if not settings.reddit_client_id or not settings.reddit_client_secret:
                raise ValueError("Reddit API credentials not configured")

            self._reddit = praw.Reddit(
                client_id=settings.reddit_client_id,
                client_secret=settings.reddit_client_secret,
                user_agent=settings.reddit_user_agent,
            )
        return self._reddit

    def extract_subreddit(self, url: str) -> Optional[str]:
        """Extract subreddit name from URL."""
        import re
        match = re.search(r'reddit\.com/r/([^/\?]+)', url)
        return match.group(1) if match else None

    async def get_subreddit_info(self, subreddit_name: str) -> Optional[Dict[str, Any]]:
        """Get basic subreddit information."""
        try:
            reddit = self._get_client()
            subreddit = reddit.subreddit(subreddit_name)

            return {
                'name': subreddit.display_name,
                'title': subreddit.title,
                'description': subreddit.public_description,
                'subscribers': subreddit.subscribers,
                'created_utc': subreddit.created_utc,
            }
        except Exception as e:
            print(f"Reddit API error: {e}")
            return None

    async def get_hot_posts(
        self,
        subreddit_name: str,
        limit: int = 25
    ) -> List[Dict[str, Any]]:
        """Get hot posts from a subreddit."""
        try:
            reddit = self._get_client()
            subreddit = reddit.subreddit(subreddit_name)

            posts = []
            for post in subreddit.hot(limit=limit):
                posts.append({
                    'id': post.id,
                    'title': post.title,
                    'score': post.score,
                    'upvote_ratio': post.upvote_ratio,
                    'num_comments': post.num_comments,
                    'created_utc': post.created_utc,
                    'selftext': post.selftext[:1000] if post.selftext else '',
                    'url': f"https://reddit.com{post.permalink}",
                    'author': str(post.author),
                })
            return posts
        except Exception as e:
            print(f"Reddit API error: {e}")
            return []

    async def get_rising_posts(
        self,
        subreddit_name: str,
        limit: int = 10
    ) -> List[Dict[str, Any]]:
        """Get rising posts (gaining traction) from a subreddit."""
        try:
            reddit = self._get_client()
            subreddit = reddit.subreddit(subreddit_name)

            posts = []
            for post in subreddit.rising(limit=limit):
                posts.append({
                    'id': post.id,
                    'title': post.title,
                    'score': post.score,
                    'upvote_ratio': post.upvote_ratio,
                    'num_comments': post.num_comments,
                    'created_utc': post.created_utc,
                    'selftext': post.selftext[:1000] if post.selftext else '',
                    'url': f"https://reddit.com{post.permalink}",
                })
            return posts
        except Exception as e:
            print(f"Reddit API error: {e}")
            return []

    async def analyze_momentum(self, subreddit_name: str) -> Dict[str, Any]:
        """
        Analyze momentum by comparing hot vs new posts.
        Identifies posts that are gaining traction quickly.
        """
        try:
            reddit = self._get_client()
            subreddit = reddit.subreddit(subreddit_name)

            # Get recent posts (last 24 hours)
            now = datetime.utcnow()
            day_ago = now - timedelta(hours=24)

            trending_posts = []
            for post in subreddit.hot(limit=50):
                post_time = datetime.utcfromtimestamp(post.created_utc)
                if post_time > day_ago:
                    # Calculate velocity (upvotes per hour)
                    hours_old = max((now - post_time).total_seconds() / 3600, 0.1)
                    velocity = post.score / hours_old

                    trending_posts.append({
                        'id': post.id,
                        'title': post.title,
                        'score': post.score,
                        'velocity': velocity,
                        'hours_old': hours_old,
                        'url': f"https://reddit.com{post.permalink}",
                    })

            # Sort by velocity
            trending_posts.sort(key=lambda x: x['velocity'], reverse=True)

            return {
                'subreddit': subreddit_name,
                'trending_posts': trending_posts[:10],
                'analyzed_at': now.isoformat(),
            }
        except Exception as e:
            print(f"Reddit API error: {e}")
            return {'subreddit': subreddit_name, 'trending_posts': [], 'error': str(e)}

    async def get_subreddit_content_for_vectorization(
        self,
        subreddit_name: str,
        max_posts: int = 20
    ) -> str:
        """
        Get combined text content from a subreddit for vectorization.
        Includes subreddit description and top post titles/content.
        """
        content_parts = []

        # Get subreddit info
        info = await self.get_subreddit_info(subreddit_name)
        if info:
            content_parts.append(f"Subreddit: r/{info['name']}")
            if info['description']:
                content_parts.append(info['description'])

        # Get hot posts
        posts = await self.get_hot_posts(subreddit_name, max_posts)
        for post in posts:
            content_parts.append(f"Post: {post['title']}")
            if post['selftext']:
                content_parts.append(post['selftext'][:500])

        return "\n\n".join(content_parts)


# Global instance
reddit_service = RedditService()
