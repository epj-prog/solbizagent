import os
from dotenv import load_dotenv

load_dotenv()

class Settings:
    # API Keys
    ANTHROPIC_API_KEY = os.getenv("ANTHROPIC_API_KEY", "")
    HELIUS_API_KEY = os.getenv("HELIUS_API_KEY", "")
    COINGECKO_API_KEY = os.getenv("COINGECKO_API_KEY", "")
    
    # Solana RPC
    SOLANA_RPC_URL = f"https://mainnet.helius-rpc.com/?api-key={HELIUS_API_KEY}" if HELIUS_API_KEY else "https://api.mainnet-beta.solana.com"
    
    # API Configuration
    API_HOST = os.getenv("API_HOST", "0.0.0.0")
    API_PORT = int(os.getenv("API_PORT", "8000"))
    
    # CORS
    CORS_ORIGINS = os.getenv("CORS_ORIGINS", "http://localhost:5173,http://localhost:3000").split(",")
    
    # Claude Model
    CLAUDE_MODEL = "claude-sonnet-4-20250514"
    
    # News Sources
    NEWS_SOURCES = [
        "https://www.coindesk.com/tag/solana/feed/",
        "https://cointelegraph.com/tags/solana/rss",
        "https://decrypt.co/feed?tag=solana"
    ]

settings = Settings()
