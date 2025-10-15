# 🚀 SETUP MANUAL - ECONOMIA DE CRÉDITOS

**OBJETIVO:** Importar e configurar a plataforma **MANUALMENTE** sem usar créditos do Replit Agent

## ⚡ PASSO A PASSO RÁPIDO (5 minutos)

### 1️⃣ INSTALAR DEPENDÊNCIAS (Terminal)
```bash
npm install
```
**Tempo:** ~1 minuto

---

### 2️⃣ CONFIGURAR SECRETS (Painel Replit 🔒)

Clique no ícone de **cadeado (🔒)** no painel lateral esquerdo e adicione **APENAS SE USAR WORKSPACE**:

**OPCIONAIS (apenas para Workspace/Supabase):**
```
REACT_APP_SUPABASE_URL = https://seu-projeto.supabase.co
REACT_APP_SUPABASE_ANON_KEY = sua_chave_anonima_supabase
```

**⚠️ IMPORTANTE - CREDENCIAIS PLUGGY:**
- **NÃO configure Pluggy nos Secrets!**
- Configure via **interface da aplicação**: `/faturamento` → **Configurações**
- Serão salvas criptografadas no banco de dados

**Tempo:** ~30 segundos

---

### 3️⃣ CRIAR TABELAS DO BANCO (Terminal)

**Opção A - Automático (Recomendado):**
```bash
# Tabelas Workspace (Supabase)
node setup-replit-import.mjs

# Tabelas Billing (PostgreSQL)
npm run db:push --force
```

**Opção B - Manual (se der erro):**
Copie e cole no **Database** → **Query** do Replit:

```sql
-- TABELAS WORKSPACE
CREATE TABLE IF NOT EXISTS workspace_pages (
  id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id VARCHAR,
  client_id VARCHAR,
  title TEXT NOT NULL,
  icon TEXT,
  cover_image TEXT,
  content JSONB,
  properties JSONB,
  parent_id VARCHAR,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS workspace_databases (
  id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id VARCHAR,
  client_id VARCHAR,
  name TEXT NOT NULL,
  icon TEXT,
  description TEXT,
  columns JSONB,
  rows JSONB,
  views JSONB,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS workspace_boards (
  id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id VARCHAR,
  client_id VARCHAR,
  name TEXT NOT NULL,
  description TEXT,
  lists JSONB,
  cards JSONB,
  labels JSONB,
  members JSONB,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- TABELAS BILLING/PLUGGY
CREATE TABLE IF NOT EXISTS pluggy_config (
  id SERIAL PRIMARY KEY,
  client_id TEXT NOT NULL,
  client_secret TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS pluggy_items (
  id TEXT PRIMARY KEY,
  connector_id INTEGER NOT NULL,
  connector_name TEXT NOT NULL,
  status TEXT NOT NULL,
  execution_status TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS cached_transactions (
  id TEXT PRIMARY KEY,
  item_id TEXT NOT NULL,
  account_id TEXT NOT NULL,
  description TEXT,
  amount DECIMAL(15, 2) NOT NULL,
  date TEXT NOT NULL,
  type TEXT,
  category TEXT,
  category_id TEXT,
  merchant JSONB,
  credit_card_metadata JSONB,
  balance DECIMAL(15, 2),
  operation_category TEXT,
  source TEXT DEFAULT 'transaction',
  bill_id TEXT,
  raw_data JSONB NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS cached_invoices (
  id TEXT PRIMARY KEY,
  item_id TEXT NOT NULL,
  account_id TEXT NOT NULL,
  due_date TEXT,
  total_amount DECIMAL(15, 2),
  line_items_count INTEGER,
  raw_data JSONB NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS cache_metadata (
  item_id TEXT PRIMARY KEY,
  last_sync TIMESTAMP DEFAULT NOW(),
  total_accounts INTEGER,
  total_transactions INTEGER,
  total_invoices INTEGER,
  period_start TEXT,
  period_end TEXT,
  raw_stats JSONB,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS attachments (
  id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT,
  type TEXT DEFAULT 'receipt',
  file_name TEXT NOT NULL,
  file_url TEXT NOT NULL,
  file_size INTEGER,
  mime_type TEXT,
  category TEXT,
  amount DECIMAL(15, 2),
  date TEXT,
  description TEXT,
  metadata JSONB,
  status TEXT DEFAULT 'active',
  processing_status TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS transaction_attachments (
  id SERIAL PRIMARY KEY,
  transaction_id TEXT NOT NULL,
  attachment_id VARCHAR NOT NULL,
  link_type TEXT DEFAULT 'manual',
  confidence DECIMAL(3, 2),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS supabase_config (
  id SERIAL PRIMARY KEY,
  supabase_url TEXT NOT NULL,
  supabase_anon_key TEXT NOT NULL,
  supabase_bucket TEXT DEFAULT 'receipts',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS n8n_config (
  id SERIAL PRIMARY KEY,
  webhook_url TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS files (
  id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT,
  file_name TEXT NOT NULL,
  file_url TEXT NOT NULL,
  file_size INTEGER,
  mime_type TEXT,
  category TEXT,
  amount DECIMAL(15, 2),
  date TEXT,
  description TEXT,
  n8n_processed TEXT DEFAULT 'pending',
  n8n_data JSONB,
  storage_type TEXT DEFAULT 'base64',
  supabase_path TEXT,
  status TEXT DEFAULT 'active',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

**Tempo:** ~2 minutos (Opção A) ou ~5 minutos (Opção B)

---

### 4️⃣ INICIAR SERVIDOR (Terminal)
```bash
npm run dev
```

**Tempo:** ~30 segundos

---

### 5️⃣ VERIFICAR FUNCIONAMENTO

1. Acesse a URL do preview (aparece no painel direito)
2. Login padrão:
   - Email: `admin@empresa.com`
   - Senha: `123456`
3. Teste as abas: Dashboard, Workspace, Faturamento

**Tempo:** ~30 segundos

---

## 📊 VERIFICAR TABELAS CRIADAS

```bash
# No terminal do Replit
DATABASE_URL=sua_url node -e "
const { Client } = require('pg');
const client = new Client({ connectionString: process.env.DATABASE_URL });
client.connect().then(() => {
  client.query('SELECT table_name FROM information_schema.tables WHERE table_schema = \\'public\\' ORDER BY table_name')
    .then(res => {
      console.log('✅ Tabelas criadas:', res.rows.map(r => r.table_name).join(', '));
      client.end();
    });
});
"
```

Deve retornar:
```
attachments, cache_metadata, cached_invoices, cached_transactions, 
files, n8n_config, pluggy_config, pluggy_items, supabase_config, 
transaction_attachments, workspace_boards, workspace_databases, workspace_pages
```

---

## 🔧 CONFIGURAÇÃO DE DEPLOY (Opcional)

**Para publicar a plataforma:**

1. Clique em **"Deploy"** no topo do Replit
2. Configure:
   - **Deployment type:** VM
   - **Build command:** `npm run build`
   - **Run command:** `npm start`
3. Clique em **"Deploy"**

---

## 🆘 TROUBLESHOOTING

### ❌ Erro: "Could not find table in schema cache"
**Solução:**
```bash
node setup-replit-import.mjs
# Aguarde 10 segundos
npm run dev
```

### ❌ Workspace carregando vazio
**Solução:**
```bash
node setup-replit-import.mjs
```

### ❌ Erro: "JWT_SECRET not configured"
**Solução:** Configure os Secrets no painel 🔒 do Replit

### ❌ Erro ao conectar banco Pluggy
**Solução:** Verifique se `PLUGGY_CLIENT_ID` e `PLUGGY_CLIENT_SECRET` estão nos Secrets

---

## 💰 ECONOMIA DE CRÉDITOS

**ANTES (com Agent):** ~1000-2000 créditos para importação
**DEPOIS (manual):** 0 créditos

**Dica:** Salve este documento e siga os passos toda vez que precisar importar/exportar

---

## 📝 ESTRUTURA DO PROJETO

```
├── src/                    # Frontend React
│   ├── components/         # Componentes UI
│   ├── pages/             # Páginas da aplicação
│   └── lib/               # Utilitários
│
├── server/                # Backend Express
│   ├── index.ts           # Servidor principal
│   ├── routes.ts          # Rotas API
│   └── db.ts              # Conexão PostgreSQL
│
├── shared/                # Código compartilhado
│   └── db-schema.ts       # Schema Drizzle ORM
│
├── api/                   # API routes (serverless)
│
└── package.json           # Dependências
```

---

## ✅ CHECKLIST FINAL

- [ ] `npm install` executado
- [ ] Secrets configurados (JWT_SECRET, PLUGGY_*, SUPABASE_*)
- [ ] Tabelas workspace criadas (setup-replit-import.mjs)
- [ ] Tabelas billing criadas (db:push ou SQL manual)
- [ ] Servidor iniciado (`npm run dev`)
- [ ] Login funcionando (admin@empresa.com / 123456)
- [ ] Dashboard carregando
- [ ] Workspace funcionando
- [ ] Faturamento acessível

---

**🎉 PRONTO! Plataforma configurada com ZERO créditos do Agent!**
