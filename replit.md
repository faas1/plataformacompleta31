# ExecutiveAI Pro - Plataforma SaaS de IA para Negócios

## 🚨 ECONOMIA DE CRÉDITOS - IMPORTAÇÃO EM 0 CRÉDITOS

### ⚡ INSTRUÇÕES PARA NOVA IMPORTAÇÃO (0 CRÉDITOS)

Quando importar este projeto do GitHub para um novo Replit:

#### **PASSO 1: Importar sem usar o Agent** ❌ NÃO clique em "Let Agent set this up"
1. Vá em: https://replit.com/import
2. Cole a URL do seu repositório GitHub
3. ⚠️ **IMPORTANTE:** Quando aparecer "Let Agent set this up" → **PULE/SKIP**
4. Clique em "Import without setup" ou "Skip Agent"

#### **PASSO 2: Criar Banco PostgreSQL (pela UI, não pelo Agent)**
1. Abra: Tools → Database
2. Clique: "Create PostgreSQL Database"
3. Aguarde criação (DATABASE_URL será criado automaticamente)

#### **PASSO 3: Executar 3 comandos no Shell**
```bash
# 1. Instalar dependências
npm install

# 2. Criar tabelas do banco
npm run db:push

# 3. Iniciar servidor
npm run dev
```

#### **PASSO 4: Configurar Credenciais (pela Interface Web)**
Configure diretamente na aplicação (SEM usar Replit Secrets):

1. **Pluggy (Faturamento)**: 
   - Acesse: `/faturamento` → Configurações
   - Cole: Client ID e Client Secret

2. **Supabase (Workspace)**: 
   - Acesse: `/configuracoes` 
   - Cole: URL e Anon Key

3. **Google Calendar** (opcional):
   - Acesse: `/configuracoes`
   - Configure OAuth

4. **N8N Webhook** (opcional):
   - Acesse: `/faturamento/anexos`
   - Configure webhook URL

#### **✅ PRONTO! 0 CRÉDITOS GASTOS!**

---

## 📚 DOCUMENTAÇÃO COMPLETA DE ECONOMIA

### 🎯 Guias Principais (LEIA ANTES DE EXPORTAR):

- 📖 **[ECONOMIA_CREDITOS_MASTER.md](ECONOMIA_CREDITOS_MASTER.md)** - Índice master completo
- 🚀 **[GUIA_EXPORTACAO_ZERO_CREDITOS.md](GUIA_EXPORTACAO_ZERO_CREDITOS.md)** - Como exportar/importar em 0 créditos
- ✅ **[CHECKLIST_IMPORTACAO_ZERO_CREDITOS.md](CHECKLIST_IMPORTACAO_ZERO_CREDITOS.md)** - Validação completa

### ⚡ Scripts Automatizados:

```bash
# Setup completo automatizado (após importar)
bash setup-import-zero-credits.sh

# Validar que tudo está ok
bash validar-setup.sh
```

### 💡 Por que estava gastando créditos?

**❌ ANTES (1000-2000 créditos):**
1. Importar do GitHub
2. **Clicar em "Let Agent set this up"** ← AQUI GASTA!
3. Agent configura tudo
4. 💸 Resultado: 1000-2000 créditos

**✅ AGORA (0 créditos):**
1. Importar do GitHub
2. **PULAR o Agent** (Skip)
3. Executar 3 comandos
4. 🎉 Resultado: 0 créditos!

---

## 📦 COMO EXPORTAR ESTA PLATAFORMA (0 Créditos)

### 1. Salvar Credenciais Manualmente (5 minutos)

**Não use o Agent! Faça você mesmo:**

1. **Pluggy**: Acesse `/faturamento` → Configurações → Copie Client ID e Secret → Salve em arquivo local
2. **Supabase**: Acesse `/configuracoes` → Copie URL e Anon Key → Salve em arquivo local
3. **Google Calendar**: Acesse `/configuracoes` → Copie credenciais → Salve em arquivo local
4. **N8N**: Acesse `/faturamento/anexos` → Copie webhook URL → Salve em arquivo local

### 2. Backup do Banco PostgreSQL (OBRIGATÓRIO se tem dados)

```bash
# Execute no Shell do Replit
pg_dump $DATABASE_URL > backup_postgres.sql

# Depois baixe o arquivo via Files
```

### 3. Backup do Estado das Automações (OBRIGATÓRIO se usa automações)

```bash
# Copie o conteúdo do arquivo
cat data/automation-state.json

# Salve em arquivo local: automation-state-backup.json
```

### 4. Exportar Código (1 minuto)

1. Clique nos 3 pontos (...) no canto superior direito
2. "Download as zip"
3. Pronto!

### 5. Push para GitHub (Melhor opção)

```bash
git add .
git commit -m "backup: preparação para exportação"
git push
```

**Vantagem:** Na próxima importação, basta importar do GitHub novamente!

---

## ✅ STATUS DO PROJETO

**✨ GitHub Import Successfully Completed - October 14, 2025 ✨**

### Latest Setup - October 14, 2025

**Infrastructure:**
- ✅ NPM dependencies installed (595 packages)
- ✅ PostgreSQL database configured (DATABASE_URL available)
- ✅ Database schema created (10 tables via Drizzle ORM)
- ✅ Workflow "Dev Server" configured and running on port 5000
- ✅ Deployment configured (VM target, build + run scripts)
- ✅ Vite configured with allowedHosts: true for Replit proxy
- ✅ Application fully functional

**What was fixed:**
- ✅ Created missing `shared/db-schema.ts` with complete Drizzle schema
- ✅ Fixed `vite.config.ts` to include `allowedHosts: true` (critical for Replit proxy)
- ✅ All 10 database tables created successfully
- ✅ Server running with Express + Vite integration
- ✅ Frontend React dashboard loading correctly

**Application Status:**
- ✅ Running in mock mode (Supabase optional)
- ✅ All navigation routes working
- ✅ Vite HMR connected
- ✅ Ready for production deployment

**Recent Fixes - October 14, 2025:**
- ✅ Google Calendar credentials persistence fixed:
  - Credentials now persist in PostgreSQL database
  - Added authentication guards (`enabled: isAuthenticated && !isLoading`) in all credential queries
  - Fixed endpoint from `credentialsManager` (file) to `credentialsDb` (database)
- ✅ Calendar events loading fixed:
  - Corrected API endpoint URLs from `/api/calendar-events` to `/api/dashboard/calendar-events`
  - Added `staleTime: 0` and `refetchOnMount: true` for fresh data on every load
  - Calendar now displays real events from Google Calendar (tested with 5 events)

---

## 🎯 ESTRUTURA DO PROJETO

Este projeto contém **DUAS plataformas integradas**:

### 1️⃣ **ExecutiveAI Pro** (CRM/Gestão)
- **Dashboard Executivo** - Análise de negócios e clientes
- **Google Calendar** - Sincronização de eventos e reuniões
- **Workspace** - Editor estilo Notion (páginas, databases, Kanban)
- **Autenticação JWT** - Sistema multi-tenant
- **Banco de dados**: Supabase (PostgreSQL)

### 2️⃣ **Plataforma de Faturamento** (Pluggy)
- **Conexão Bancária** - Via Pluggy.ai (Open Banking)
- **Dashboard Financeiro** - Transações e faturas de cartão
- **Análise de Gastos** - Projeções e insights
- **Upload de Anexos** - Recibos e notas fiscais
- **Banco de dados**: PostgreSQL local (Replit)

---

## 🗄️ BANCOS DE DADOS

### PostgreSQL Local (Replit)
**Usado para:** Plataforma de Faturamento (Pluggy)

**Tabelas (10):**
1. `pluggy_items` - Conexões bancárias
2. `pluggy_config` - Configurações Pluggy
3. `cached_transactions` - Transações
4. `cached_invoices` - Faturas
5. `cache_metadata` - Metadados de sync
6. `attachments` - Anexos/recibos
7. `files` - Arquivos processados
8. `transaction_attachments` - Relações
9. `supabase_config` - Config Supabase
10. `n8n_config` - Config webhook

### Supabase (PostgreSQL Externo)
**Usado para:** Workspace, CRM, Clientes

**Tabelas (3):**
1. `workspace_pages` - Páginas estilo Notion
2. `workspace_databases` - Databases personalizadas
3. `workspace_boards` - Quadros Kanban

---

## ⚡ Quick Start (Primeira Vez)

### 1. Instalar Dependências
```bash
npm install
```

### 2. Criar Tabelas do Banco
```bash
npm run db:push
```

### 3. Iniciar Aplicação
```bash
npm run dev
```

**Acesse:** https://your-repl-url.replit.dev

### 4. Configurar Credenciais (via Interface)
- **Pluggy**: `/faturamento` → Configurações
- **Supabase**: `/configuracoes`
- **Google Calendar**: `/configuracoes`

---

## 📁 Estrutura de Arquivos

```
projeto/
├── src/                     # Frontend React
│   ├── components/          # Componentes
│   ├── pages/              # Páginas
│   └── lib/                # Utilidades
│
├── server/                  # Backend Express
│   ├── index.ts            # Servidor principal
│   ├── routes/             # Rotas API
│   └── lib/                # Serviços
│
├── shared/                  # Código compartilhado
│   └── db-schema.ts        # Schema Drizzle
│
├── package.json            # Dependências
├── vite.config.ts          # Config Vite
├── drizzle.config.ts       # Config Drizzle
└── start.sh               # Script de inicialização
```

---

## 🚀 Deploy (Produção)

**Configuração:**
- Tipo: VM (servidor sempre ativo)
- Build: `npm run build`
- Run: `npm start`

Clique em **Deploy** no Replit para publicar.

---

## 💡 Troubleshooting

### Problema: "DATABASE_URL not found"
**Solução:**
```bash
# Criar banco via UI: Tools → Database → Create PostgreSQL Database
# Depois rodar: npm run db:push
```

### Problema: Supabase não configurado
**Solução:**
- Acesse `/configuracoes`
- Configure URL e Anon Key
- Ou continue usando mock mode

### Problema: Credenciais Pluggy inválidas
**Solução:**
1. Obtenha credenciais em: https://dashboard.pluggy.ai/
2. Configure em: `/faturamento` → Configurações
3. Teste a conexão

### Problema: Workspace vazio
**Solução:**
```bash
# Executar setup do Supabase
node setup-replit-import.mjs
```

---

## 🔗 Links Úteis

- **Pluggy Dashboard**: https://dashboard.pluggy.ai/
- **Supabase Dashboard**: https://app.supabase.com/
- **Documentação Pluggy**: https://docs.pluggy.ai/

---

## 📚 Documentação Adicional

### Para Economia de Créditos:
- **ECONOMIA_CREDITOS_MASTER.md** - Índice master
- **GUIA_EXPORTACAO_ZERO_CREDITOS.md** - Guia completo exportação/importação
- **CHECKLIST_IMPORTACAO_ZERO_CREDITOS.md** - Checklist de validação
- **setup-import-zero-credits.sh** - Script automatizado
- **validar-setup.sh** - Script de validação

### Para Features:
- **GARANTIA_FATURAS_COMPLETAS.md** - Sistema de faturas
- **TROUBLESHOOTING_FATURAS.md** - Diagnóstico de problemas
- **ARQUITETURA_E_AUTOMACOES.md** - Arquitetura da plataforma

---

**Última atualização:** October 14, 2025  
**Versão:** 4.0.0 - Setup Otimizado Zero Créditos  
**Status:** ✅ Totalmente configurado e funcional
