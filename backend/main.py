from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import uvicorn

from config import settings
from agents.news_hub import NewsHubAgent
from agents.trading_assistant import TradingAssistant

app = FastAPI(
    title="Solana AI Agent API",
    description="AI-powered Solana ecosystem insights and trading intelligence",
    version="1.0.0"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize agents
news_agent = NewsHubAgent()
trading_agent = TradingAssistant()

# Request Models
class NewsRequest(BaseModel):
    hours: Optional[int] = 24

class NewsSearchRequest(BaseModel):
    query: str

class TokenAnalysisRequest(BaseModel):
    symbol: str

class MarketOverviewRequest(BaseModel):
    limit: Optional[int] = 10

# Routes
@app.get("/")
async def root():
    return {
        "message": "Solana AI Agent API",
        "version": "1.0.0",
        "endpoints": {
            "news": "/api/news",
            "news_search": "/api/news/search",
            "token_analysis": "/api/trading/analyze",
            "market_overview": "/api/trading/overview",
            "dex_comparison": "/api/trading/dexes"
        }
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

# News Hub Endpoints
@app.get("/api/news")
async def get_news(hours: int = 24):
    """Get latest Solana news with AI analysis"""
    try:
        result = news_agent.get_latest_news(hours)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/news/search")
async def search_news(request: NewsSearchRequest):
    """Search news by keyword"""
    try:
        result = news_agent.search_news(request.query)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Trading Assistant Endpoints
@app.get("/api/trading/tokens")
async def get_tokens(limit: int = 10):
    """Get top Solana ecosystem tokens"""
    try:
        tokens = trading_agent.get_solana_tokens(limit)
        return {"tokens": tokens, "count": len(tokens)}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/trading/analyze")
async def analyze_token(request: TokenAnalysisRequest):
    """Analyze a specific token with AI insights"""
    try:
        result = trading_agent.analyze_token(request.symbol)
        if not result.get('success', False) and 'error' in result:
            raise HTTPException(status_code=404, detail=result['error'])
        return result
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/trading/overview")
async def get_market_overview(limit: int = 15):
    """Get Solana market overview with top movers"""
    try:
        result = trading_agent.get_market_overview()
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/trading/dexes")
async def compare_dexes():
    """Compare popular Solana DEXes"""
    try:
        result = trading_agent.compare_dexes()
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host=settings.API_HOST,
        port=settings.API_PORT,
        reload=True
    )
