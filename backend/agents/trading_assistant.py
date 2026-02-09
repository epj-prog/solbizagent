import requests
from typing import Dict, List, Optional
from anthropic import Anthropic
from config import settings

class TradingAssistant:
    def __init__(self):
        self.client = Anthropic(api_key=settings.ANTHROPIC_API_KEY)
        self.coingecko_base = "https://api.coingecko.com/api/v3"
        self.jupiter_base = "https://api.jup.ag"
    
    def get_token_info(self, token_symbol: str) -> Optional[Dict]:
        """Get token information from CoinGecko"""
        try:
            # Search for token
            search_url = f"{self.coingecko_base}/search?query={token_symbol}"
            search_response = requests.get(search_url, timeout=10)
            search_data = search_response.json()
            
            if not search_data.get('coins'):
                return None
            
            # Get first matching coin
            coin = search_data['coins'][0]
            coin_id = coin['id']
            
            # Get detailed info
            info_url = f"{self.coingecko_base}/coins/{coin_id}"
            info_response = requests.get(info_url, timeout=10)
            coin_data = info_response.json()
            
            market_data = coin_data.get('market_data', {})
            
            return {
                'symbol': coin_data.get('symbol', '').upper(),
                'name': coin_data.get('name', ''),
                'price_usd': market_data.get('current_price', {}).get('usd', 0),
                'price_change_24h': market_data.get('price_change_percentage_24h', 0),
                'market_cap': market_data.get('market_cap', {}).get('usd', 0),
                'volume_24h': market_data.get('total_volume', {}).get('usd', 0),
                'circulating_supply': market_data.get('circulating_supply', 0),
                'ath': market_data.get('ath', {}).get('usd', 0),
                'ath_change_percentage': market_data.get('ath_change_percentage', {}).get('usd', 0),
                'description': coin_data.get('description', {}).get('en', '')[:500]
            }
        except Exception as e:
            print(f"Error fetching token info: {e}")
            return None
    
    def get_solana_tokens(self, limit: int = 10) -> List[Dict]:
        """Get top Solana ecosystem tokens"""
        try:
            url = f"{self.coingecko_base}/coins/markets"
            params = {
                'vs_currency': 'usd',
                'category': 'solana-ecosystem',
                'order': 'market_cap_desc',
                'per_page': limit,
                'page': 1,
                'sparkline': False
            }
            
            response = requests.get(url, params=params, timeout=10)
            data = response.json()
            
            tokens = []
            for coin in data:
                tokens.append({
                    'symbol': coin.get('symbol', '').upper(),
                    'name': coin.get('name', ''),
                    'price_usd': coin.get('current_price', 0),
                    'price_change_24h': coin.get('price_change_percentage_24h', 0),
                    'market_cap': coin.get('market_cap', 0),
                    'volume_24h': coin.get('total_volume', 0),
                    'rank': coin.get('market_cap_rank', 0)
                })
            
            return tokens
        except Exception as e:
            print(f"Error fetching Solana tokens: {e}")
            return []
    
    def analyze_token(self, token_symbol: str) -> Dict:
        """Analyze a token using AI"""
        token_info = self.get_token_info(token_symbol)
        
        if not token_info:
            return {
                'error': f'Token {token_symbol} not found',
                'success': False
            }
        
        prompt = f"""Analyze this cryptocurrency token and provide trading insights:

Token: {token_info['name']} ({token_info['symbol']})
Current Price: ${token_info['price_usd']:,.2f}
24h Change: {token_info['price_change_24h']:.2f}%
Market Cap: ${token_info['market_cap']:,.0f}
24h Volume: ${token_info['volume_24h']:,.0f}
ATH: ${token_info['ath']:,.2f} (Current: {token_info['ath_change_percentage']:.1f}% from ATH)

Description: {token_info['description']}

Provide:
1. Brief analysis (2-3 sentences)
2. Key metrics interpretation
3. Risk level (Low/Medium/High)
4. Notable observations
5. Similar tokens to compare with

Respond in JSON format:
{{
    "analysis": "brief analysis here",
    "metrics_interpretation": "what the metrics indicate",
    "risk_level": "Low|Medium|High",
    "risk_reasoning": "why this risk level",
    "observations": ["observation 1", "observation 2", ...],
    "similar_tokens": ["token1", "token2", ...]
}}"""
        
        try:
            response = self.client.messages.create(
                model=settings.CLAUDE_MODEL,
                max_tokens=1000,
                messages=[{"role": "user", "content": prompt}]
            )
            
            import json
            analysis_text = response.content[0].text
            
            if "```json" in analysis_text:
                analysis_text = analysis_text.split("```json")[1].split("```")[0]
            elif "```" in analysis_text:
                analysis_text = analysis_text.split("```")[1].split("```")[0]
            
            analysis = json.loads(analysis_text.strip())
            analysis['token_data'] = token_info
            analysis['success'] = True
            
            return analysis
            
        except Exception as e:
            print(f"Error analyzing token: {e}")
            return {
                'token_data': token_info,
                'analysis': 'Analysis unavailable',
                'success': False
            }
    
    def compare_dexes(self) -> Dict:
        """Compare popular Solana DEXes"""
        dexes = [
            {
                'name': 'Jupiter',
                'type': 'Aggregator',
                'features': ['Best price routing', 'Limit orders', 'DCA'],
                'liquidity': 'Aggregated from multiple DEXes'
            },
            {
                'name': 'Raydium',
                'type': 'AMM',
                'features': ['Concentrated liquidity', 'Farms', 'AcceleRaytor'],
                'liquidity': 'Deep SOL pairs'
            },
            {
                'name': 'Orca',
                'type': 'AMM',
                'features': ['Whirlpools', 'Low slippage', 'User-friendly'],
                'liquidity': 'Strong stablecoin pairs'
            },
            {
                'name': 'Meteora',
                'type': 'Dynamic AMM',
                'features': ['Dynamic fees', 'DLMM pools', 'Multi-token'],
                'liquidity': 'Innovative pool types'
            }
        ]
        
        return {
            'dexes': dexes,
            'recommendation': 'Use Jupiter aggregator for best prices across all DEXes',
            'note': 'Jupiter aggregates liquidity from Raydium, Orca, Meteora, and others'
        }
    
    def get_market_overview(self) -> Dict:
        """Get Solana ecosystem market overview"""
        tokens = self.get_solana_tokens(15)
        
        if not tokens:
            return {'error': 'Unable to fetch market data'}
        
        # Calculate aggregate metrics
        total_market_cap = sum(t['market_cap'] for t in tokens if t['market_cap'])
        total_volume = sum(t['volume_24h'] for t in tokens if t['volume_24h'])
        avg_change = sum(t['price_change_24h'] for t in tokens if t['price_change_24h']) / len(tokens)
        
        gainers = sorted([t for t in tokens if t['price_change_24h'] > 0], 
                        key=lambda x: x['price_change_24h'], reverse=True)[:5]
        losers = sorted([t for t in tokens if t['price_change_24h'] < 0], 
                       key=lambda x: x['price_change_24h'])[:5]
        
        return {
            'total_tokens': len(tokens),
            'total_market_cap': total_market_cap,
            'total_volume_24h': total_volume,
            'average_change_24h': avg_change,
            'top_gainers': gainers,
            'top_losers': losers,
            'all_tokens': tokens
        }
