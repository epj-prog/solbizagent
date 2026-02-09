# Solana AI Agent - Colosseum Hackathon

> 🏆 Building for the Colosseum Agent Hackathon - $100k Prize Pool

## 🎯 Vision

An intelligent AI agent that provides real-time insights and analysis for the Solana ecosystem, combining news monitoring with trading intelligence.

## ✨ Core Modules

### 📰 News Hub
- Real-time Solana ecosystem news aggregation
- Impact analysis on market and protocols
- Categorized and summarized updates
- Source verification and credibility scoring

### 📊 Trading Assistant
- Live token analytics and price tracking
- Volume, liquidity, and market cap analysis
- DEX comparison and routing optimization
- Risk assessment and opportunity alerts

## 🔧 Tech Stack

**Backend:**
- Python 3.11+
- FastAPI for API endpoints
- Claude API (Anthropic) for AI intelligence
- Solana Web3.js for blockchain integration

**Frontend:**
- React + Vite
- Tailwind CSS
- Recharts for data visualization
- Solana Wallet Adapter

**Data Sources:**
- Helius API (Solana RPC)
- Jupiter API (DEX aggregation)
- CoinGecko API (market data)
- News APIs (crypto news feeds)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Python 3.11+
- Anthropic API Key

### Installation

```bash
# Install backend dependencies
cd backend
pip install -r requirements.txt

# Install frontend dependencies
cd ../frontend
npm install
```

### Configuration

Create `.env` files in both backend and frontend directories:

**backend/.env:**
```
ANTHROPIC_API_KEY=your_key_here
HELIUS_API_KEY=your_key_here
```

**frontend/.env:**
```
VITE_API_URL=http://localhost:8000
```

### Running Locally

```bash
# Terminal 1 - Backend
cd backend
python main.py

# Terminal 2 - Frontend
cd frontend
npm run dev
```

## 📁 Project Structure

```
solana-agent-hackathon/
├── backend/           # Python FastAPI backend
│   ├── agents/       # AI agent modules
│   ├── api/          # API endpoints
│   ├── services/     # External service integrations
│   └── utils/        # Helper functions
├── frontend/         # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
├── docs/             # Documentation
└── README.md
```

## 🎯 Solana Integration

This project leverages Solana's core strengths:
- **Speed:** Real-time data processing and analysis
- **Low Fees:** Cost-effective on-chain data queries
- **Composability:** Integration with major Solana protocols (Jupiter, Pyth, etc.)

## 🏗️ Development Roadmap

- [x] Project setup and architecture
- [ ] News Hub module implementation
- [ ] Trading Assistant module implementation
- [ ] Frontend UI/UX design
- [ ] Solana blockchain integration
- [ ] Testing and optimization
- [ ] Demo video production
- [ ] Final submission

## 📝 License

MIT License - Built for Colosseum Agent Hackathon 2026

## 🔗 Links

- [Hackathon Page](https://colosseum.com/agent-hackathon)
- [Documentation](./docs)
- [Live Demo](#) (Coming soon)
