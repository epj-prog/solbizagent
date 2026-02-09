import { Newspaper, TrendingUp, Sparkles, ArrowRight } from 'lucide-react';

function HomePage({ onNavigate }) {
  const features = [
    {
      id: 'news',
      title: 'News Hub',
      icon: Newspaper,
      description: 'Stay updated with real-time Solana ecosystem news. AI-powered analysis categorizes and summarizes the latest developments.',
      color: 'from-purple-500 to-pink-500',
      stats: ['Real-time feeds', 'AI Analysis', 'Impact scoring']
    },
    {
      id: 'trading',
      title: 'Trading Assistant',
      icon: TrendingUp,
      description: 'Intelligent market insights for Solana tokens. Compare DEXes, analyze tokens, and track market trends.',
      color: 'from-green-500 to-teal-500',
      stats: ['Token analysis', 'DEX comparison', 'Market overview']
    }
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="text-center space-y-6 py-12">
        <div className="inline-flex items-center px-4 py-2 bg-solana-purple/20 rounded-full border border-solana-purple/30">
          <Sparkles className="w-4 h-4 text-solana-green mr-2" />
          <span className="text-sm text-gray-300">Built for Colosseum Agent Hackathon 2026</span>
        </div>
        
        <h1 className="text-5xl md:text-6xl font-bold">
          <span className="gradient-text">Solana AI Agent</span>
        </h1>
        
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Your intelligent companion for navigating the Solana ecosystem. 
          Real-time news analysis and trading insights powered by AI.
        </p>
        
        <div className="flex items-center justify-center gap-4 pt-4">
          <button
            onClick={() => onNavigate('news')}
            className="px-6 py-3 bg-solana-purple hover:bg-solana-purple/80 text-white rounded-lg font-semibold transition-all transform hover:scale-105"
          >
            Explore News Hub
          </button>
          <button
            onClick={() => onNavigate('trading')}
            className="px-6 py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-lg font-semibold transition-all"
          >
            View Markets
          </button>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-2 gap-8">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <div
              key={feature.id}
              className="bg-gray-900 border border-gray-800 rounded-2xl p-8 card-hover cursor-pointer"
              onClick={() => onNavigate(feature.id)}
            >
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6`}>
                <Icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-3">
                {feature.title}
              </h3>
              
              <p className="text-gray-400 mb-6">
                {feature.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {feature.stats.map((stat, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-gray-800 text-gray-300 text-sm rounded-full"
                  >
                    {stat}
                  </span>
                ))}
              </div>
              
              <div className="flex items-center text-solana-green hover:text-solana-green/80 transition-colors">
                <span className="font-semibold">Explore module</span>
                <ArrowRight className="w-5 h-5 ml-2" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Stats Section */}
      <div className="bg-gradient-to-r from-solana-purple/10 to-solana-green/10 border border-solana-purple/20 rounded-2xl p-8">
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold gradient-text mb-2">24/7</div>
            <div className="text-gray-400">Real-time Monitoring</div>
          </div>
          <div>
            <div className="text-4xl font-bold gradient-text mb-2">AI-Powered</div>
            <div className="text-gray-400">Intelligent Analysis</div>
          </div>
          <div>
            <div className="text-4xl font-bold gradient-text mb-2">Solana</div>
            <div className="text-gray-400">Ecosystem Focus</div>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="space-y-6">
        <h2 className="text-3xl font-bold text-center">How It Works</h2>
        
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-solana-purple/20 flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-solana-purple">1</span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Aggregate Data</h3>
            <p className="text-gray-400 text-sm">
              Collect real-time news and market data from multiple sources across the Solana ecosystem
            </p>
          </div>
          
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-solana-green/20 flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-solana-green">2</span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">AI Analysis</h3>
            <p className="text-gray-400 text-sm">
              Claude AI processes and analyzes the data to extract insights and identify trends
            </p>
          </div>
          
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-purple-400">3</span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Actionable Insights</h3>
            <p className="text-gray-400 text-sm">
              Receive clear, categorized information to make informed decisions
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
