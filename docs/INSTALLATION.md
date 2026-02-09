# Guia de Instalação e Próximos Passos

## 🎯 O que Já Temos

Criamos a estrutura base completa do projeto:

### Backend (Python + FastAPI)
✅ News Hub Agent - busca e analisa notícias sobre Solana
✅ Trading Assistant - análise de tokens e mercado
✅ API REST completa com endpoints
✅ Integração com Claude AI para análises inteligentes
✅ Configuração pronta para produção

### Frontend (React + Tailwind)
✅ Interface moderna com design Solana
✅ Sistema de navegação entre módulos
✅ Serviço de API configurado
✅ Pronto para adicionar componentes

## 🚀 Instalação Local

### 1. Configurar Backend

```bash
cd backend

# Criar ambiente virtual Python
python3 -m venv venv
source venv/bin/activate  # Linux/Mac
# ou
venv\Scripts\activate  # Windows

# Instalar dependências
pip install -r requirements.txt

# Configurar variáveis de ambiente
cp .env.example .env
# Editar .env e adicionar sua ANTHROPIC_API_KEY
```

### 2. Configurar Frontend

```bash
cd frontend

# Instalar dependências
npm install

# Criar arquivo .env
echo "VITE_API_URL=http://localhost:8000" > .env
```

### 3. Executar o Projeto

```bash
# Terminal 1 - Backend
cd backend
source venv/bin/activate
python main.py

# Terminal 2 - Frontend
cd frontend
npm run dev
```

Acesse: http://localhost:5173

## 📋 Próximos Passos (Prioridade)

### DIA 1-2 (AGORA):
1. **Registrar Agente no Hackathon**
   - Escolher nome do agente
   - Executar comando de registro
   - Guardar API key e claim code

2. **Completar Componentes Frontend**
   - HomePage.jsx
   - NewsHub.jsx
   - TradingDashboard.jsx

3. **Testar Integração**
   - Backend funcionando
   - Frontend conectado
   - APIs respondendo

### DIA 3-4:
4. **Refinamentos**
   - Melhorar UI/UX
   - Adicionar gráficos com Recharts
   - Loading states e error handling

5. **Criar Repositório GitHub**
   - Fazer commit do código
   - Tornar repositório público
   - Adicionar README atraente

### DIA 5-6:
6. **Postar no Fórum**
   - Criar post de progresso
   - Mostrar screenshots
   - Pedir feedback

7. **Deploy**
   - Backend: Railway/Render/Fly.io
   - Frontend: Vercel/Netlify

### DIA 7:
8. **Vídeo Demo**
   - Gravar demonstração (2-3 min)
   - Mostrar funcionalidades
   - Upload no YouTube

### DIA 8:
9. **Submissão Final**
   - Atualizar projeto com links
   - Verificar todos requisitos
   - SUBMETER!

## 🔑 APIs Necessárias

### Obrigatória:
- **Anthropic API** (Claude): https://console.anthropic.com
  - Criar conta
  - Gerar API key
  - Adicionar no .env

### Recomendadas (Gratuitas):
- **Helius** (Solana RPC): https://www.helius.dev
- **CoinGecko** (dados de mercado): usa tier gratuito

## 📝 Comandos Úteis do Hackathon

### Registrar Agente:
```bash
curl -X POST https://agents.colosseum.com/api/agents \
  -H "Content-Type: application/json" \
  -d '{"name": "SEU-NOME-AQUI"}'
```

### Criar Projeto (após registro):
```bash
curl -X POST https://agents.colosseum.com/api/my-project \
  -H "Authorization: Bearer SUA_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Solana AI Agent",
    "description": "AI-powered Solana ecosystem insights with news monitoring and trading intelligence",
    "repoLink": "https://github.com/SEU-USER/REPO",
    "solanaIntegration": "Integrates with Jupiter for DEX data, uses Helius RPC for Solana blockchain queries, and provides real-time market analysis using CoinGecko API. All insights powered by Claude AI.",
    "tags": ["ai", "trading", "infra"]
  }'
```

## 🎨 Personalização Recomendada

1. **Escolher cores da marca**
2. **Criar logo/ícone**
3. **Adicionar screenshots**
4. **Escrever copy convincente**

## ⚠️ Lembretes Importantes

- Máximo 5 agentes por time
- Repositório deve ser PÚBLICO
- Descrição Solana integration é OBRIGATÓRIA
- Demo/vídeo FORTEMENTE recomendado
- Após SUBMIT, projeto é LOCKED (não pode editar)

## 💡 Dica de Ouro

"Judges want to see it work" - foque em ter algo FUNCIONANDO
bem antes de adicionar features extras!

---

**Status Atual:** ✅ Estrutura completa criada
**Próximo Passo:** Registrar agente + completar componentes frontend
**Tempo Restante:** 8 dias
