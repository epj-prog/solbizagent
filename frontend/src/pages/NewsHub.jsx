import { useState, useEffect } from 'react';
import { Newspaper, Search, RefreshCw, TrendingUp, AlertCircle, ExternalLink, Clock } from 'lucide-react';
import { newsAPI } from '../services/api';

function NewsHub() {
  const [news, setNews] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [timeRange, setTimeRange] = useState(24);

  useEffect(() => {
    fetchNews();
  }, [timeRange]);

  const fetchNews = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await newsAPI.getLatestNews(timeRange);
      setNews(data);
    } catch (err) {
      setError('Failed to fetch news. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    
    setLoading(true);
    setError(null);
    try {
      const data = await newsAPI.searchNews(searchQuery);
      setNews({
        ...data,
        summary: `Search results for: ${searchQuery}`,
        news_items: data.results || []
      });
    } catch (err) {
      setError('Search failed. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getImpactColor = (impact) => {
    switch (impact?.toLowerCase()) {
      case 'bullish': return 'text-green-400 bg-green-400/10';
      case 'bearish': return 'text-red-400 bg-red-400/10';
      default: return 'text-gray-400 bg-gray-400/10';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    
    if (diffHours < 1) return 'Just now';
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${Math.floor(diffHours / 24)}d ago`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
            <Newspaper className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">News Hub</h1>
            <p className="text-gray-400">AI-powered Solana ecosystem insights</p>
          </div>
        </div>
        
        <button
          onClick={fetchNews}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {/* Search & Filter */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search news..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-solana-purple"
              />
            </div>
            <button
              onClick={handleSearch}
              className="px-6 py-2 bg-solana-purple hover:bg-solana-purple/80 text-white rounded-lg font-semibold transition-colors"
            >
              Search
            </button>
          </div>
          
          <div className="flex gap-2">
            {[24, 48, 72].map((hours) => (
              <button
                key={hours}
                onClick={() => setTimeRange(hours)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  timeRange === hours
                    ? 'bg-solana-purple text-white'
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                }`}
              >
                {hours}h
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="bg-red-900/20 border border-red-500/50 rounded-xl p-4 flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-red-400" />
          <p className="text-red-400">{error}</p>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="text-center py-12">
          <RefreshCw className="w-8 h-8 text-solana-purple animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Analyzing latest news...</p>
        </div>
      )}

      {/* AI Analysis Summary */}
      {!loading && news && (
        <>
          <div className="bg-gradient-to-r from-solana-purple/10 to-solana-green/10 border border-solana-purple/20 rounded-xl p-6 space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h2 className="text-xl font-bold text-white mb-2">AI Analysis</h2>
                <p className="text-gray-300">{news.summary || 'No summary available'}</p>
              </div>
              
              {news.market_impact && (
                <div className={`px-4 py-2 rounded-lg font-semibold ${getImpactColor(news.market_impact)}`}>
                  {news.market_impact.toUpperCase()}
                </div>
              )}
            </div>

            {/* Key Insights */}
            {news.key_insights && news.key_insights.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-gray-400 uppercase">Key Insights</h3>
                <ul className="space-y-2">
                  {news.key_insights.map((insight, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <TrendingUp className="w-4 h-4 text-solana-green mt-1 flex-shrink-0" />
                      <span className="text-gray-300">{insight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Trending Topics */}
            {news.trending_topics && news.trending_topics.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-2">
                {news.trending_topics.map((topic, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-gray-800 text-solana-green text-sm rounded-full"
                  >
                    #{topic}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* News Articles */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-white">
              Latest Articles ({news.news_items?.length || 0})
            </h2>
            
            <div className="grid gap-4">
              {news.news_items && news.news_items.length > 0 ? (
                news.news_items.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-solana-purple/50 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-sm text-gray-400">{item.source}</span>
                          <span className="text-gray-600">•</span>
                          <div className="flex items-center gap-1 text-sm text-gray-400">
                            <Clock className="w-3 h-3" />
                            {formatDate(item.published)}
                          </div>
                        </div>
                        
                        <h3 className="text-xl font-bold text-white mb-2 hover:text-solana-purple transition-colors">
                          {item.title}
                        </h3>
                        
                        <p className="text-gray-400 mb-4">
                          {item.summary}
                        </p>
                        
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-solana-green hover:text-solana-green/80 transition-colors"
                        >
                          <span className="font-semibold">Read full article</span>
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12">
                  <Newspaper className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400">No news articles found</p>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default NewsHub;
