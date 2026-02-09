import { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Search, RefreshCw, AlertCircle, BarChart3, DollarSign } from 'lucide-react';
import { tradingAPI } from '../services/api';

function TradingDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [marketData, setMarketData] = useState(null);
  const [tokenAnalysis, setTokenAnalysis] = useState(null);
  const [dexData, setDexData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchSymbol, setSearchSymbol] = useState('');

  useEffect(() => {
    fetchMarketOverview();
    fetchDexData();
  }, []);

  const fetchMarketOverview = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await tradingAPI.getMarketOverview();
      setMarketData(data);
    } catch (err) {
      setError('Failed to fetch market data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchDexData = async () => {
    try {
      const data = await tradingAPI.compareDexes();
      setDexData(data);
    } catch (err) {
      console.error('Failed to fetch DEX data:', err);
    }
  };

  const analyzeToken = async () => {
    if (!searchSymbol.trim()) return;
    
    setLoading(true);
    setError(null);
    try {
      const data = await tradingAPI.analyzeToken(searchSymbol);
      setTokenAnalysis(data);
      setActiveTab('analysis');
    } catch (err) {
      setError(`Token "${searchSymbol}" not found`);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (value) => {
    if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`;
    if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`;
    if (value >= 1e3) return `$${(value / 1e3).toFixed(2)}K`;
    return `$${value.toFixed(2)}`;
  };

  const formatPercent = (value) => {
    return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`;
  };

  const getRiskColor = (risk) => {
    switch (risk?.toLowerCase()) {
      case 'low': return 'text-green-400 bg-green-400/10';
      case 'medium': return 'text-yellow-400 bg-yellow-400/10';
      case 'high': return 'text-red-400 bg-red-400/10';
      default: return 'text-gray-400 bg-gray-400/10';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-teal-500 flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Trading Assistant</h1>
            <p className="text-gray-400">Intelligent Solana market insights</p>
          </div>
        </div>
        
        <button
          onClick={fetchMarketOverview}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {/* Token Search */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search token (e.g., SOL, JUP, BONK)..."
              value={searchSymbol}
              onChange={(e) => setSearchSymbol(e.target.value.toUpperCase())}
              onKeyPress={(e) => e.key === 'Enter' && analyzeToken()}
              className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-solana-green"
            />
          </div>
          <button
            onClick={analyzeToken}
            className="px-6 py-2 bg-solana-green hover:bg-solana-green/80 text-black font-semibold rounded-lg transition-colors"
          >
            Analyze
          </button>
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="bg-red-900/20 border border-red-500/50 rounded-xl p-4 flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-red-400" />
          <p className="text-red-400">{error}</p>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-2 border-b border-gray-800">
        {['overview', 'analysis', 'dexes'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 font-semibold capitalize transition-colors ${
              activeTab === tab
                ? 'text-white border-b-2 border-solana-green'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Loading State */}
      {loading && activeTab === 'overview' && (
        <div className="text-center py-12">
          <RefreshCw className="w-8 h-8 text-solana-green animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Loading market data...</p>
        </div>
      )}

      {/* Overview Tab */}
      {!loading && activeTab === 'overview' && marketData && (
        <div className="space-y-6">
          {/* Market Stats */}
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="w-5 h-5 text-gray-400" />
                <span className="text-sm text-gray-400">Total Market Cap</span>
              </div>
              <div className="text-2xl font-bold text-white">
                {formatCurrency(marketData.total_market_cap)}
              </div>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
              <div className="flex items-center gap-2 mb-2">
                <BarChart3 className="w-5 h-5 text-gray-400" />
                <span className="text-sm text-gray-400">24h Volume</span>
              </div>
              <div className="text-2xl font-bold text-white">
                {formatCurrency(marketData.total_volume_24h)}
              </div>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-gray-400" />
                <span className="text-sm text-gray-400">Avg. Change 24h</span>
              </div>
              <div className={`text-2xl font-bold ${marketData.average_change_24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {formatPercent(marketData.average_change_24h)}
              </div>
            </div>
          </div>

          {/* Top Movers */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Gainers */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-400" />
                Top Gainers
              </h2>
              <div className="space-y-2">
                {marketData.top_gainers?.map((token, idx) => (
                  <div key={idx} className="bg-gray-900 border border-gray-800 rounded-lg p-4 hover:border-green-500/50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-white">{token.symbol}</div>
                        <div className="text-sm text-gray-400">{token.name}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-white">{formatCurrency(token.price_usd)}</div>
                        <div className="text-sm text-green-400">{formatPercent(token.price_change_24h)}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Losers */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <TrendingDown className="w-5 h-5 text-red-400" />
                Top Losers
              </h2>
              <div className="space-y-2">
                {marketData.top_losers?.map((token, idx) => (
                  <div key={idx} className="bg-gray-900 border border-gray-800 rounded-lg p-4 hover:border-red-500/50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-white">{token.symbol}</div>
                        <div className="text-sm text-gray-400">{token.name}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-white">{formatCurrency(token.price_usd)}</div>
                        <div className="text-sm text-red-400">{formatPercent(token.price_change_24h)}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* All Tokens Table */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-white">All Tokens</h2>
            <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-800">
                    <tr>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-400">#</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-400">Token</th>
                      <th className="px-6 py-3 text-right text-sm font-semibold text-gray-400">Price</th>
                      <th className="px-6 py-3 text-right text-sm font-semibold text-gray-400">24h %</th>
                      <th className="px-6 py-3 text-right text-sm font-semibold text-gray-400">Market Cap</th>
                      <th className="px-6 py-3 text-right text-sm font-semibold text-gray-400">Volume</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-800">
                    {marketData.all_tokens?.map((token, idx) => (
                      <tr key={idx} className="hover:bg-gray-800/50 transition-colors">
                        <td className="px-6 py-4 text-gray-400">{token.rank}</td>
                        <td className="px-6 py-4">
                          <div className="font-semibold text-white">{token.symbol}</div>
                          <div className="text-sm text-gray-400">{token.name}</div>
                        </td>
                        <td className="px-6 py-4 text-right text-white">{formatCurrency(token.price_usd)}</td>
                        <td className={`px-6 py-4 text-right font-semibold ${token.price_change_24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                          {formatPercent(token.price_change_24h)}
                        </td>
                        <td className="px-6 py-4 text-right text-gray-300">{formatCurrency(token.market_cap)}</td>
                        <td className="px-6 py-4 text-right text-gray-300">{formatCurrency(token.volume_24h)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Analysis Tab */}
      {activeTab === 'analysis' && tokenAnalysis && (
        <div className="space-y-6">
          {tokenAnalysis.success ? (
            <>
              {/* Token Info Card */}
              <div className="bg-gradient-to-r from-solana-green/10 to-teal-500/10 border border-solana-green/20 rounded-xl p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-3xl font-bold text-white mb-1">
                      {tokenAnalysis.token_data.name} ({tokenAnalysis.token_data.symbol})
                    </h2>
                    <div className="text-2xl font-bold text-solana-green">
                      {formatCurrency(tokenAnalysis.token_data.price_usd)}
                    </div>
                  </div>
                  <div className={`px-4 py-2 rounded-lg font-semibold ${getRiskColor(tokenAnalysis.risk_level)}`}>
                    {tokenAnalysis.risk_level} Risk
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <div className="text-sm text-gray-400 mb-1">24h Change</div>
                    <div className={`text-lg font-semibold ${tokenAnalysis.token_data.price_change_24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {formatPercent(tokenAnalysis.token_data.price_change_24h)}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-400 mb-1">Market Cap</div>
                    <div className="text-lg font-semibold text-white">
                      {formatCurrency(tokenAnalysis.token_data.market_cap)}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-400 mb-1">24h Volume</div>
                    <div className="text-lg font-semibold text-white">
                      {formatCurrency(tokenAnalysis.token_data.volume_24h)}
                    </div>
                  </div>
                </div>
              </div>

              {/* AI Analysis */}
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 space-y-4">
                <h3 className="text-xl font-bold text-white">AI Analysis</h3>
                <p className="text-gray-300">{tokenAnalysis.analysis}</p>
                
                {tokenAnalysis.metrics_interpretation && (
                  <div>
                    <h4 className="text-sm font-semibold text-gray-400 uppercase mb-2">Metrics Interpretation</h4>
                    <p className="text-gray-300">{tokenAnalysis.metrics_interpretation}</p>
                  </div>
                )}

                {tokenAnalysis.risk_reasoning && (
                  <div>
                    <h4 className="text-sm font-semibold text-gray-400 uppercase mb-2">Risk Assessment</h4>
                    <p className="text-gray-300">{tokenAnalysis.risk_reasoning}</p>
                  </div>
                )}

                {tokenAnalysis.observations && tokenAnalysis.observations.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold text-gray-400 uppercase mb-2">Key Observations</h4>
                    <ul className="space-y-2">
                      {tokenAnalysis.observations.map((obs, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-solana-green mt-1">•</span>
                          <span className="text-gray-300">{obs}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {tokenAnalysis.similar_tokens && tokenAnalysis.similar_tokens.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold text-gray-400 uppercase mb-2">Similar Tokens</h4>
                    <div className="flex flex-wrap gap-2">
                      {tokenAnalysis.similar_tokens.map((token, idx) => (
                        <span key={idx} className="px-3 py-1 bg-gray-800 text-gray-300 rounded-full">
                          {token}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <AlertCircle className="w-12 h-12 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400">Search for a token to see analysis</p>
            </div>
          )}
        </div>
      )}

      {/* DEX Comparison Tab */}
      {activeTab === 'dexes' && dexData && (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-2">Recommendation</h2>
            <p className="text-gray-300">{dexData.recommendation}</p>
            {dexData.note && (
              <p className="text-sm text-gray-400 mt-2">{dexData.note}</p>
            )}
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {dexData.dexes?.map((dex, idx) => (
              <div key={idx} className="bg-gray-900 border border-gray-800 rounded-xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-white">{dex.name}</h3>
                  <span className="px-3 py-1 bg-solana-purple/20 text-solana-purple text-sm rounded-full">
                    {dex.type}
                  </span>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-400 uppercase mb-2">Features</h4>
                  <div className="flex flex-wrap gap-2">
                    {dex.features.map((feature, fidx) => (
                      <span key={fidx} className="px-3 py-1 bg-gray-800 text-gray-300 text-sm rounded-full">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-400 uppercase mb-2">Liquidity</h4>
                  <p className="text-gray-300">{dex.liquidity}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default TradingDashboard;
