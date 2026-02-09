import feedparser
import requests
from datetime import datetime, timedelta
from typing import List, Dict
from anthropic import Anthropic
from config import settings

class NewsHubAgent:
    def __init__(self):
        self.client = Anthropic(api_key=settings.ANTHROPIC_API_KEY)
        self.sources = settings.NEWS_SOURCES
    
    def fetch_news(self, hours: int = 24) -> List[Dict]:
        """Fetch news from multiple sources"""
        all_news = []
        cutoff_time = datetime.now() - timedelta(hours=hours)
        
        for source_url in self.sources:
            try:
                feed = feedparser.parse(source_url)
                for entry in feed.entries[:10]:  # Limit to 10 per source
                    # Parse publication date
                    pub_date = None
                    if hasattr(entry, 'published_parsed'):
                        pub_date = datetime(*entry.published_parsed[:6])
                    
                    # Only include recent news
                    if pub_date and pub_date > cutoff_time:
                        all_news.append({
                            'title': entry.title,
                            'link': entry.link,
                            'summary': entry.get('summary', '')[:500],
                            'published': pub_date.isoformat(),
                            'source': feed.feed.get('title', 'Unknown')
                        })
            except Exception as e:
                print(f"Error fetching from {source_url}: {e}")
                continue
        
        # Sort by date, newest first
        all_news.sort(key=lambda x: x['published'], reverse=True)
        return all_news[:20]  # Return top 20
    
    def analyze_news(self, news_items: List[Dict]) -> Dict:
        """Analyze news using Claude AI"""
        if not news_items:
            return {
                'summary': 'No recent news found.',
                'key_insights': [],
                'market_impact': 'neutral',
                'categories': {}
            }
        
        # Prepare news for analysis
        news_text = "\n\n".join([
            f"**{item['title']}**\n"
            f"Source: {item['source']}\n"
            f"Published: {item['published']}\n"
            f"Summary: {item['summary']}\n"
            f"Link: {item['link']}"
            for item in news_items
        ])
        
        prompt = f"""Analyze the following recent Solana ecosystem news and provide:

1. A concise overall summary (2-3 sentences)
2. 3-5 key insights or trends
3. Market impact assessment (bullish/bearish/neutral) with brief reasoning
4. Categorization (DeFi, NFTs, Infrastructure, Adoption, Technical, Governance, etc.)

Recent News:
{news_text}

Respond in JSON format:
{{
    "summary": "overall summary here",
    "key_insights": ["insight 1", "insight 2", ...],
    "market_impact": "bullish|bearish|neutral",
    "market_reasoning": "why this impact",
    "categories": {{"category": count, ...}},
    "trending_topics": ["topic 1", "topic 2", ...]
}}"""
        
        try:
            response = self.client.messages.create(
                model=settings.CLAUDE_MODEL,
                max_tokens=1500,
                messages=[{"role": "user", "content": prompt}]
            )
            
            # Extract JSON from response
            import json
            analysis_text = response.content[0].text
            
            # Try to parse JSON (Claude might wrap it in markdown)
            if "```json" in analysis_text:
                analysis_text = analysis_text.split("```json")[1].split("```")[0]
            elif "```" in analysis_text:
                analysis_text = analysis_text.split("```")[1].split("```")[0]
            
            analysis = json.loads(analysis_text.strip())
            analysis['news_items'] = news_items
            
            return analysis
            
        except Exception as e:
            print(f"Error analyzing news: {e}")
            return {
                'summary': 'Analysis unavailable',
                'key_insights': [],
                'market_impact': 'neutral',
                'news_items': news_items
            }
    
    def get_latest_news(self, hours: int = 24) -> Dict:
        """Main method to get and analyze latest news"""
        news = self.fetch_news(hours)
        analysis = self.analyze_news(news)
        return analysis
    
    def search_news(self, query: str) -> Dict:
        """Search news by keyword"""
        all_news = self.fetch_news(hours=72)  # Search last 3 days
        
        # Filter by query
        filtered = [
            item for item in all_news
            if query.lower() in item['title'].lower() or 
               query.lower() in item['summary'].lower()
        ]
        
        return {
            'query': query,
            'results': filtered,
            'count': len(filtered)
        }
