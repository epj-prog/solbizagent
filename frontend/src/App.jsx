import { useState } from 'react';
import { Newspaper, TrendingUp, Home } from 'lucide-react';
import NewsHub from './pages/NewsHub';
import TradingDashboard from './pages/TradingDashboard';
import HomePage from './pages/HomePage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const navigation = [
    { id: 'home', name: 'Home', icon: Home },
    { id: 'news', name: 'News Hub', icon: Newspaper },
    { id: 'trading', name: 'Trading', icon: TrendingUp },
  ];

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={setCurrentPage} />;
      case 'news':
        return <NewsHub />;
      case 'trading':
        return <TradingDashboard />;
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-solana-dark">
      {/* Header */}
      <header className="bg-gray-900 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold gradient-text">
                Solana AI Agent
              </h1>
            </div>
            <nav className="flex space-x-4">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setCurrentPage(item.id)}
                    className={`flex items-center px-4 py-2 rounded-lg transition-colors ${
                      currentPage === item.id
                        ? 'bg-solana-purple text-white'
                        : 'text-gray-400 hover:text-white hover:bg-gray-800'
                    }`}
                  >
                    <Icon className="w-5 h-5 mr-2" />
                    {item.name}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderPage()}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-400">
            Built for Colosseum Agent Hackathon 2026 • Powered by Claude AI
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
