# 🏗️ Arquitetura e Automações - Referência Técnica

## 📊 Estrutura do Projeto

### Frontend (src/)
```
src/
├── pages/          # Rotas da aplicação
├── components/     # Componentes React
├── hooks/          # Hooks customizados
├── stores/         # Zustand stores (billing, notion)
├── lib/            # Utilitários e clients
└── types/          # TypeScript types
```

### Backend (server/)
```
server/
├── index.ts           # Entry point Express
├── routes.ts          # Registro de rotas
├── db.ts              # Conexão Drizzle PostgreSQL
├── lib/
│   ├── billing-service.ts      # Lógica faturas Pluggy
│   ├── automationManager.ts    # Sistema de automação
│   ├── credentialsManager.ts   # Gestão credenciais
│   └── dynamicSupabase.ts      # Client Supabase dinâmico
└── routes/
    ├── auth.ts        # Autenticação JWT
    ├── billing.ts     # APIs Pluggy/Faturamento
    ├── workspace.ts   # APIs Workspace/Notion
    ├── dashboard.ts   # APIs Dashboard
    └── credentials.ts # APIs Credenciais
```

### Schema Compartilhado (shared/)
```
shared/
└── db-schema.ts    # Schema Drizzle completo
```

---

## 🔄 Automações do Sistema

### 1. Detecção de Novos Clientes (WhatsApp)
**Arquivo:** `server/lib/automationManager.ts`

**Como funciona:**
1. Sistema monitora mensagens WhatsApp (via webhook externo)
2. Detecta novos números que nunca conversaram
3. Adiciona automaticamente como cliente
4. Registra primeira conversa

**Estado salvo em:**
- **Arquivo:** `data/automation-state.json` ← **CRÍTICO PARA BACKUP**
- **Tabela:** `dashboard_completo_v5_base` (Supabase)

**Estrutura do arquivo de estado:**
```json
{
  "processedClients": ["5511999999999", "5511888888888"],
  "lastRun": "2025-10-14T10:00:00Z",
  "enabled": true
}
```

**⚠️ REATIVAÇÃO OBRIGATÓRIA após importação:**

1. **Restaurar arquivo de estado:**
   ```bash
   # Copiar backup do automation-state.json
   cp automation-state-backup.json data/automation-state.json
   ```

2. **Configurar webhook WhatsApp:**
   - Seu sistema WhatsApp (Evolution API, Baileys, etc) precisa enviar webhooks para:
   - `https://[seu-novo-replit].replit.app/api/automation/webhook`
   - Configure no painel do seu provedor WhatsApp

3. **Verificar automação:**
   ```bash
   # Endpoint de status
   GET /api/automation/status
   
   # Resposta esperada:
   {
     "enabled": true,
     "processedClients": 150,
     "lastRun": "2025-10-14T10:00:00Z"
   }
   ```

### 2. Sincronização Google Calendar
**Arquivo:** `server/routes/dashboard.ts` (endpoint `/api/calendar-events`)

**Como funciona:**
1. Backend usa Google Calendar API
2. Busca eventos do calendário configurado
3. Retorna eventos para o dashboard

**Credenciais:**
- Salvas em: PostgreSQL ou variáveis de ambiente
- Reconfigurar em: `/configuracoes`

**⚠️ REATIVAÇÃO OBRIGATÓRIA após importação:**

1. **Reautorizar Google:**
   - Acesse `/configuracoes`
   - Seção "Google Calendar"
   - Clique em "Conectar Google Calendar"
   - Autorize novamente (OAuth flow)
   
2. **Atualizar Redirect URI no Google Console:**
   - Acesse [Google Cloud Console](https://console.cloud.google.com)
   - Seu projeto → APIs & Services → Credentials
   - Edite seu OAuth Client ID
   - Adicione: `https://[seu-novo-replit].replit.app/api/auth/google/callback`

### 3. Processamento de Anexos (OCR via N8N)
**Arquivo:** `server/lib/credentialsDb.ts`

**Como funciona:**
1. Usuário faz upload de foto de recibo
2. Frontend envia para webhook N8N configurado
3. N8N processa OCR e extrai dados
4. Webhook retorna dados estruturados
5. Sistema salva na tabela `files`

**Configuração:**
- Webhook URL salvo em: `n8n_config` table
- Reconfigurar em: `/faturamento/anexos` → Configurações

**⚠️ REATIVAÇÃO OBRIGATÓRIA após importação:**

1. **Atualizar webhook N8N:**
   - Acesse seu workflow N8N
   - Encontre o nó Webhook que chama de volta o Replit
   - Atualize a URL para: `https://[seu-novo-replit].replit.app/api/files/ocr-result`
   
2. **Reconfigurar no Replit:**
   - Acesse `/faturamento/anexos` → Configurações
   - Cole a nova URL do webhook N8N de entrada
   - Teste enviando uma foto de recibo

### 4. Cache de Transações Pluggy
**Arquivo:** `server/lib/billing-service.ts`

**Como funciona:**
1. Backend conecta com Pluggy API
2. Busca transações e faturas
3. Salva em cache local (PostgreSQL)
4. Frontend lê do cache

**Tabelas de cache:**
- `cached_transactions` - Transações bancárias
- `cached_invoices` - Faturas de cartão
- `cache_metadata` - Controle de sincronização

**Reativação:**
- ✅ Automática após configurar Pluggy
- ✅ Cache é recriado ao conectar banco

---

## 🗄️ Bancos de Dados

### PostgreSQL Local (Replit)
**10 tabelas criadas via Drizzle:**

1. **pluggy_items** - Items conectados (bancos/cartões)
2. **pluggy_config** - Client ID e Secret do Pluggy
3. **cached_transactions** - Cache de transações
4. **cached_invoices** - Cache de faturas
5. **cache_metadata** - Metadados de sincronização
6. **attachments** - Anexos de recibos
7. **files** - Arquivos processados pelo OCR
8. **transaction_attachments** - Relação transação-anexo
9. **supabase_config** - URL e Anon Key do Supabase
10. **n8n_config** - Webhook URL do N8N

**Comando para criar:**
```bash
npm run db:push
```

### Supabase (PostgreSQL Externo)
**3 tabelas Workspace:**

1. **workspace_pages** - Páginas estilo Notion
2. **workspace_databases** - Databases personalizadas
3. **workspace_boards** - Quadros Kanban

**Comando para criar:**
```bash
node setup-replit-import.mjs
```

**Tabela CRM (pré-existente):**
- **dashboard_completo_v5_base** - Dados do dashboard

---

## 🔌 Integrações Externas

### 1. Pluggy (Open Banking)
**Client:** `src/lib/pluggyClient.ts`

**Endpoints usados:**
- `/auth` - Autenticação
- `/items` - Listar conexões bancárias
- `/accounts` - Contas bancárias
- `/transactions` - Transações
- `/invoices` - Faturas de cartão

**Credenciais:**
- Salvas em: `pluggy_config` table
- Configurar em: `/faturamento` → Configurações

### 2. Supabase (Workspace + Storage)
**Client:** `server/lib/dynamicSupabase.ts`

**Usado para:**
- Workspace (páginas, databases, boards)
- Dashboard (clientes, conversas)
- Storage de arquivos (futuro)

**Credenciais:**
- Salvas em: `supabase_config` table
- Configurar em: `/configuracoes`

### 3. Google Calendar
**Client:** `googleapis` package

**Usado para:**
- Sincronizar eventos
- Mostrar próximos compromissos
- Integração com dashboard

**Credenciais:**
- OAuth credentials
- Configurar em: `/configuracoes`

### 4. N8N Webhook (OCR)
**Endpoint:** Configurável

**Fluxo:**
1. Upload foto → Frontend
2. POST para webhook N8N
3. N8N faz OCR (Google Vision, Tesseract, etc)
4. Retorna JSON estruturado
5. Backend salva em `files`

**Webhook URL:**
- Salvo em: `n8n_config` table
- Configurar em: `/faturamento/anexos`

---

## 🔐 Sistema de Credenciais

### Arquitetura
**Arquivo:** `server/lib/credentialsManager.ts`

**Prioridade de carregamento:**
1. **Arquivo local** (`data/credentials.json`) - Mais alta
2. **PostgreSQL** (tabelas `*_config`) - Média
3. **Variáveis de ambiente** - Mais baixa

**Vantagens:**
- ✅ Não depende de Replit Secrets
- ✅ Sobrevive a reimportações
- ✅ Configurável via interface web
- ✅ Backup automático em arquivo

### Salvar Credenciais

**Pluggy:**
```typescript
POST /api/credentials/pluggy
{
  "clientId": "xxx",
  "clientSecret": "yyy"
}
```

**Supabase:**
```typescript
POST /api/credentials/supabase
{
  "url": "https://xxx.supabase.co",
  "anonKey": "yyy"
}
```

**N8N Webhook:**
```typescript
POST /api/credentials/n8n
{
  "webhookUrl": "https://n8n.example.com/webhook/xxx"
}
```

---

## 🚀 Fluxo de Inicialização

### Desenvolvimento (npm run dev)
```bash
bash start.sh
  ↓
PORT=5000 NODE_ENV=development tsx server/index.ts
  ↓
1. Carrega credenciais (arquivo → DB → env)
2. Conecta PostgreSQL via Drizzle
3. Registra rotas Express
4. Inicia Vite middleware (SSR)
5. Serve app em 0.0.0.0:5000
```

### Produção (npm start)
```bash
npm run build
  ↓
vite build → dist/
  ↓
NODE_ENV=production tsx server/index.ts
  ↓
1. Carrega credenciais
2. Conecta PostgreSQL
3. Registra rotas Express
4. Serve static files (dist/)
5. Serve em 0.0.0.0:5000
```

---

## 📦 Preservação 100% na Exportação

### O que VAI no ZIP (automático):
✅ Todo código (src/, server/, shared/)
✅ Configurações (package.json, vite.config.ts, etc)
✅ Schema do banco (shared/db-schema.ts)
✅ Scripts (start.sh, setup-replit-import.mjs)
✅ Documentação (todos .md)

### O que NÃO vai no ZIP (precisa salvar):
❌ Credenciais (Pluggy, Supabase, Google, N8N)
❌ Dados do PostgreSQL (tabelas com dados)
❌ Estado das automações (arquivo `data/automation-state.json`)

### Como Preservar Credenciais:

**Opção 1: Backup do Arquivo**
```bash
# Baixar do Replit atual
cat data/credentials.json
# Copiar conteúdo
# Colar no novo Replit em data/credentials.json
```

**Opção 2: Backup do Banco**
```bash
# Exportar credenciais
psql $DATABASE_URL -c "SELECT * FROM pluggy_config" > pluggy.sql
psql $DATABASE_URL -c "SELECT * FROM supabase_config" > supabase.sql
psql $DATABASE_URL -c "SELECT * FROM n8n_config" > n8n.sql
```

**Opção 3: Reconfigurar via Interface (mais fácil)**
- Anote as credenciais
- Configure novamente em `/faturamento` e `/configuracoes`

---

## 🔄 Reativação no Novo Replit

### Passo a Passo:

1. **Instalar dependências**
   ```bash
   npm install
   ```

2. **Criar tabelas PostgreSQL**
   ```bash
   npm run db:push
   ```

3. **Criar tabelas Supabase (opcional)**
   ```bash
   node setup-replit-import.mjs
   ```

4. **Restaurar credenciais**
   - Opção A: Copiar `data/credentials.json`
   - Opção B: Reconfigurar via interface
   - Opção C: Restaurar SQL dos backups

5. **Iniciar aplicação**
   ```bash
   npm run dev
   ```

### Verificações:

✅ Dashboard carregando em `/`
✅ Faturamento acessível em `/faturamento`
✅ Workspace funcionando em `/workspace`
✅ Credenciais Pluggy configuradas
✅ Credenciais Supabase configuradas
✅ Automações reativadas

---

## 🎯 Garantias

Seguindo esta documentação você preserva:

✅ **100% do código** - Tudo vem no ZIP
✅ **100% da arquitetura** - Schema Drizzle preservado
✅ **100% das rotas** - Backend completo
✅ **100% das automações** - Código preservado
✅ **100% das integrações** - Clients preservados

**Único requisito:** Reconfigurar credenciais (2 minutos via interface)

---

## 🎯 Checklist de Preservação 100% - Automações

### Antes de Exportar:

**Arquivos críticos para backup:**
- [ ] `data/automation-state.json` - Estado das automações WhatsApp
- [ ] `data/credentials.json` - Credenciais (se existir)
- [ ] Backup PostgreSQL: `pg_dump $DATABASE_URL > backup.sql`

**Informações para anotar:**
- [ ] URL do webhook WhatsApp atual
- [ ] URL do webhook N8N (entrada e saída)
- [ ] Redirect URI do Google OAuth configurado
- [ ] Client ID e Secret do Pluggy
- [ ] URL e Anon Key do Supabase

### Depois de Importar:

**Restaurações obrigatórias:**
1. [ ] Restaurar `data/automation-state.json`
2. [ ] Restaurar backup PostgreSQL
3. [ ] Reconfigurar credenciais via interface

**Reativações obrigatórias:**
1. [ ] Atualizar webhook WhatsApp para novo URL Replit
2. [ ] Atualizar webhook N8N para novo URL Replit
3. [ ] Atualizar Redirect URI do Google OAuth
4. [ ] Reconectar contas bancárias via Pluggy (se necessário)
5. [ ] Testar cada automação

**Comandos de verificação:**
```bash
# Verificar automação WhatsApp
curl https://[seu-replit].replit.app/api/automation/status

# Verificar Google Calendar
curl https://[seu-replit].replit.app/api/calendar-events

# Verificar Pluggy
curl https://[seu-replit].replit.app/api/billing/items
```

---

## ✅ Garantias Finais

Seguindo TODAS as instruções deste documento:

✅ **100% das automações preservadas** - WhatsApp, Calendar, N8N, Pluggy
✅ **100% do estado preservado** - Arquivo automation-state.json
✅ **100% dos dados preservados** - Backup PostgreSQL completo
✅ **100% das credenciais preservadas** - Backup manual ou arquivo
✅ **100% das integrações reativadas** - Webhooks atualizados

**Tempo estimado de reativação:** 10-15 minutos

---

**Última atualização:** 14 de Outubro de 2025
