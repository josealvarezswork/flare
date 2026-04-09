"""Twitter/X scraping service using Apify."""

from typing import Optional, List, Dict, Any

from app.config import settings


class TwitterService:
    """Service for scraping Twitter/X data via Apify."""

    def __init__(self):
        self._client = None

    def _get_client(self):
        """Lazy initialization of Apify client."""
        if self._client is None:
            from apify_client import ApifyClient

            if not settings.apify_api_token:
                raise ValueError("Apify API token not configured")

            self._client = ApifyClient(settings.apify_api_token)
        return self._client

    def extract_username(self, url: str) -> Optional[str]:
        """Extract username from Twitter/X URL."""
        import re
        match = re.search(r'(?:twitter|x)\.com/([^/\?]+)', url)
        if match:
            username = match.group(1)
            # Filter out common non-user paths
            if username.lower() not in ['home', 'explore', 'search', 'settings', 'i']:
                return username
        return None

    async def search_tweets(
        self,
        query: str,
        max_tweets: int = 100
    ) -> List[Dict[str, Any]]:
        """Search tweets by query using Apify Twitter Scraper."""
        try:
            client = self._get_client()

            run_input = {
                "searchTerms": [query],
                "maxTweets": max_tweets,
                "sort": "Top",
            }

            # Run the Twitter scraper actor
            run = client.actor("apidojo/twitter-scraper").call(run_input=run_input)

            tweets = []
            for item in client.dataset(run["defaultDatasetId"]).iterate_items():
                tweets.append({
                    'id': item.get('id'),
                    'text': item.get('full_text', item.get('text', '')),
                    'likes': item.get('favorite_count', 0),
                    'retweets': item.get('retweet_count', 0),
                    'replies': item.get('reply_count', 0),
                    'created_at': item.get('created_at'),
                    'username': item.get('user', {}).get('screen_name'),
                    'user_followers': item.get('user', {}).get('followers_count', 0),
                })

            return tweets
        except Exception as e:
            print(f"Twitter/Apify error: {e}")
            return []

    async def get_user_tweets(
        self,
        username: str,
        max_tweets: int = 50
    ) -> List[Dict[str, Any]]:
        """Get tweets from a specific user."""
        try:
            client = self._get_client()

            run_input = {
                "handle": [username],
                "maxTweets": max_tweets,
            }

            run = client.actor("apidojo/twitter-scraper").call(run_input=run_input)

            tweets = []
            for item in client.dataset(run["defaultDatasetId"]).iterate_items():
                tweets.append({
                    'id': item.get('id'),
                    'text': item.get('full_text', item.get('text', '')),
                    'likes': item.get('favorite_count', 0),
                    'retweets': item.get('retweet_count', 0),
                    'created_at': item.get('created_at'),
                })

            return tweets
        except Exception as e:
            print(f"Twitter/Apify error: {e}")
            return []

    async def get_trending_topics(self, woeid: int = 1) -> List[Dict[str, Any]]:
        """
        Get trending topics.
        woeid: Where On Earth ID (1 = Worldwide, 23424977 = US)
        """
        try:
            client = self._get_client()

            run_input = {
                "getTrends": True,
                "woeid": woeid,
            }

            run = client.actor("apidojo/twitter-scraper").call(run_input=run_input)

            trends = []
            for item in client.dataset(run["defaultDatasetId"]).iterate_items():
                if 'trends' in item:
                    for trend in item['trends']:
                        trends.append({
                            'name': trend.get('name'),
                            'tweet_volume': trend.get('tweet_volume'),
                            'url': trend.get('url'),
                        })

            return trends
        except Exception as e:
            print(f"Twitter/Apify error: {e}")
            return []

    async def get_user_content_for_vectorization(
        self,
        username: str,
        max_tweets: int = 30
    ) -> str:
        """
        Get combined text content from a Twitter user for vectorization.
        """
        content_parts = [f"Twitter user: @{username}"]

        tweets = await self.get_user_tweets(username, max_tweets)
        for tweet in tweets:
            if tweet['text']:
                content_parts.append(tweet['text'])

        return "\n\n".join(content_parts)


# Global instance
twitter_service = TwitterService()
