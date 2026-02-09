import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// News Hub API
export const newsAPI = {
  getLatestNews: async (hours = 24) => {
    const response = await api.get(`/api/news?hours=${hours}`);
    return response.data;
  },
  
  searchNews: async (query) => {
    const response = await api.post('/api/news/search', { query });
    return response.data;
  },
};

// Trading Assistant API
export const tradingAPI = {
  getTokens: async (limit = 10) => {
    const response = await api.get(`/api/trading/tokens?limit=${limit}`);
    return response.data;
  },
  
  analyzeToken: async (symbol) => {
    const response = await api.post('/api/trading/analyze', { symbol });
    return response.data;
  },
  
  getMarketOverview: async (limit = 15) => {
    const response = await api.get(`/api/trading/overview?limit=${limit}`);
    return response.data;
  },
  
  compareDexes: async () => {
    const response = await api.get('/api/trading/dexes');
    return response.data;
  },
};

export default api;
