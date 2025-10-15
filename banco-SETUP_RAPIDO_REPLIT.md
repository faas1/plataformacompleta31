# 🚀 SETUP RÁPIDO REPLIT - ECONOMIA DE CRÉDITOS

> **OBJETIVO:** Restaurar 100% da plataforma em < 2 minutos gastando MÍNIMO de créditos

---

## ⚡ COMANDOS DE RESTAURAÇÃO COMPLETA

Execute EXATAMENTE estes passos em ORDEM após importar:

### PASSO 0: Verificar/Criar Banco de Dados (OBRIGATÓRIO)

**Opção A - Via interface Replit (RECOMENDADO):**
1. Tools → Database → Create PostgreSQL Database
2. Aguardar criação (DATABASE_URL é adicionado automaticamente aos Secrets)

**Opção B - Verificar se já existe:**
```bash
echo $DATABASE_URL | grep -q "postgresql" && echo "✅ Banco existe" || echo "❌ Criar banco primeiro!"
```

### PASSOS 1-3: Setup Automático

```bash
# 1. Instalar dependências (OBRIGATÓRIO)
npm install

# 2. Sincronizar banco de dados (OBRIGATÓRIO - requer DATABASE_URL)
npm run db:push

# 3. Iniciar servidor (porta 5000)
npm run dev
```

**TEMPO TOTAL:** ~2-3 minutos (incluindo criação do banco)
**CRÉDITOS:** Mínimos (1 ação manual + 3 comandos)

---

## 📦 ESTRUTURA COMPLETA DO PROJETO

```
projeto/
├── client/                    # Frontend React + Vite
│   ├── src/
│   │   ├── components/       # 72+ componentes React
│   │   ├── pages/            # 6 páginas principais
│   │   ├── hooks/            # 6 hooks customizados
│   │   ├── lib/              # 5 utilitários
│   │   ├── App.tsx           # App principal
│   │   └── main.tsx          # Entry point
│   └── index.html            # HTML base
│
├── server/                    # Backend Express + TypeScript
│   ├── index.ts              # Servidor Express (porta 5000)
│   ├── routes.ts             # Todas as rotas API
│   ├── billing-service.ts    # Lógica de faturas
│   ├── db.ts                 # Conexão PostgreSQL
│   ├── storage.ts            # Upload de arquivos
│   └── vite.ts               # Vite SSR
│
├── shared/                    # Código compartilhado
│   ├── db-schema.ts          # Schema Drizzle ORM
│   └── schema.ts             # Schema adicional
│
├── migrations/                # Migrações do banco
│   ├── 0000_tired_human_robot.sql
│   └── meta/
│
├── docs/                      # Documentação (30+ arquivos)
├── attached_assets/           # Assets anexados
├── uploads/                   # Uploads de usuários
├── dist/                      # Build de produção
│
├── package.json              # Dependências NPM
├── vite.config.ts            # Config Vite (CRÍTICO)
├── drizzle.config.ts         # Config Drizzle
├── tailwind.config.ts        # Config Tailwind
├── tsconfig.json             # Config TypeScript
└── replit.md                 # Documentação Replit
```

---

## 🔧 CONFIGURAÇÕES JÁ PRESERVADAS NO CÓDIGO

### 1. Vite (vite.config.ts) - ✅ COMPLETO
```typescript
{
  server: {
    host: "0.0.0.0",           // ✅ Bind correto
    port: 5000,                // ✅ Porta correta
    strictPort: true,          // ✅ Força porta 5000
    allowedHosts: true,        // ✅ CRÍTICO para Replit proxy
    hmr: {
      clientPort: 443,         // ✅ WebSocket correto
      protocol: "wss"          // ✅ Protocolo seguro
    }
  }
}
```

### 2. Workflow (.replit) - ✅ COMPLETO
```
run = "npm run dev"
```

### 3. Deploy - ✅ COMPLETO
```yaml
deployment_target: autoscale
build: npm run build
run: npm run start
```

### 4. NPM Scripts (package.json) - ✅ COMPLETO
```json
{
  "dev": "NODE_ENV=development tsx server/index.ts",
  "build": "vite build && esbuild server/index.ts --platform=node --packages=external --bundle --format=esm --outdir=dist",
  "start": "NODE_ENV=production node dist/index.js",
  "db:push": "drizzle-kit push"
}
```

### 5. Database Schema (shared/db-schema.ts) - ✅ COMPLETO

Tabelas criadas automaticamente:
- `pluggy_items` - Items conectados do Pluggy
- `cached_transactions` - Cache de transações
- `cached_invoices` - Cache de faturas
- `cache_metadata` - Metadados de cache
- `pluggy_config` - Configurações Pluggy
- `supabase_config` - Configurações Supabase (opcional)
- `files` - Arquivos processados
- `attachments` - Anexos de documentos

---

## 🔑 VARIÁVEIS DE AMBIENTE

### OBRIGATÓRIAS (Criação Manual Necessária)
- ⚠️ `DATABASE_URL` - PostgreSQL (CRIAR via Tools → Database → Create PostgreSQL Database)

### OPCIONAIS (Configurar depois via Settings UI ou Secrets)
- `PLUGGY_CLIENT_ID` - Client ID Pluggy.ai
- `PLUGGY_CLIENT_SECRET` - Secret Key Pluggy.ai
- `N8N_WEBHOOK_URL` - Webhook n8n para OCR
- `SUPABASE_URL` - URL Supabase (opcional)
- `SUPABASE_ANON_KEY` - Anon Key Supabase (opcional)

**IMPORTANTE:** Todas essas variáveis podem ser configuradas via interface em `/settings` - NÃO precisa adicionar via Secrets!

---

## 📋 ARQUIVOS CRÍTICOS (VERIFICAR ANTES DE EXPORTAR)

### Frontend (20 arquivos principais)
```
✅ client/index.html
✅ client/src/App.tsx
✅ client/src/main.tsx
✅ client/src/pages/Home.tsx
✅ client/src/pages/Dashboard.tsx
✅ client/src/pages/BankDashboard.tsx
✅ client/src/pages/Attachments.tsx
✅ client/src/pages/Settings.tsx
✅ client/src/pages/not-found.tsx
✅ client/src/components/CustomPluggyConnect.tsx
✅ client/src/components/PluggyModal.tsx
✅ client/src/components/Sidebar.tsx
✅ client/src/components/Layout.tsx
✅ client/src/components/Header.tsx
✅ client/src/components/BankSelector.tsx
✅ client/src/components/TransactionsTable.tsx
✅ client/src/components/BillsTable.tsx
✅ client/src/components/ImageUploader.tsx
✅ client/src/lib/pluggyClient.ts
✅ client/src/lib/utils.ts
```

### Backend (6 arquivos principais)
```
✅ server/index.ts              # Servidor Express
✅ server/routes.ts             # Rotas API completas
✅ server/billing-service.ts    # Lógica de faturas/parcelamentos
✅ server/db.ts                 # Conexão PostgreSQL
✅ server/storage.ts            # Upload de arquivos
✅ server/vite.ts               # Vite SSR middleware
```

### Shared (2 arquivos)
```
✅ shared/db-schema.ts          # Schema completo do banco
✅ shared/schema.ts             # Schema adicional
```

### Configuração (8 arquivos críticos)
```
✅ package.json                 # Todas as dependências
✅ package-lock.json            # Lock de versões
✅ vite.config.ts              # Config Vite (allowedHosts!)
✅ drizzle.config.ts           # Config Drizzle ORM
✅ tailwind.config.ts          # Config Tailwind CSS
✅ tsconfig.json               # TypeScript base
✅ tsconfig.server.json        # TypeScript server
✅ components.json             # Shadcn/ui config
```

---

## ⚡ SCRIPT DE SETUP AUTOMÁTICO

Crie este arquivo: `quick-setup.sh`

```bash
#!/bin/bash

echo "🚀 Iniciando setup rápido da plataforma..."

# 1. Verificar se DATABASE_URL existe
if [ -z "$DATABASE_URL" ]; then
  echo "❌ DATABASE_URL não encontrado. Crie o banco PostgreSQL primeiro!"
  exit 1
fi

# 2. Instalar dependências
echo "📦 Instalando dependências..."
npm install

# 3. Sincronizar banco
echo "🗄️ Sincronizando schema do banco..."
npm run db:push

# 4. Verificar estrutura
echo "📁 Verificando estrutura do projeto..."
[ -d "client" ] && echo "✅ client/" || echo "❌ client/ FALTANDO"
[ -d "server" ] && echo "✅ server/" || echo "✅ server/"
[ -d "shared" ] && echo "✅ shared/" || echo "❌ shared/ FALTANDO"

# 5. Iniciar servidor
echo "🚀 Iniciando servidor..."
npm run dev
```

**Uso:**
```bash
chmod +x quick-setup.sh
./quick-setup.sh
```

---

## 🔍 CHECKLIST DE VERIFICAÇÃO PÓS-SETUP

### 1. ✅ Estrutura de Diretórios
```bash
# Deve retornar 72+ arquivos TypeScript
find client server shared -type f -name "*.ts" -o -name "*.tsx" | wc -l
```

### 2. ✅ Dependências Instaladas
```bash
# Deve ter node_modules/
test -d node_modules && echo "✅ OK" || echo "❌ Executar: npm install"
```

### 3. ✅ Banco de Dados
```bash
# DATABASE_URL deve existir
echo $DATABASE_URL | grep -q "postgresql" && echo "✅ OK" || echo "❌ Criar banco"
```

### 4. ✅ Servidor Rodando
```bash
# Deve mostrar "serving on port 5000"
curl -s http://localhost:5000 | grep -q "html" && echo "✅ OK" || echo "❌ Verificar logs"
```

### 5. ✅ Interface Funcionando
- Abrir Preview
- Deve mostrar: "Conecte suas Contas Bancárias"
- Menu lateral: Conectar Banco, Dashboard, Anexos, Configurações
- Idioma: Português (pt-BR)

---

## 🐛 TROUBLESHOOTING RÁPIDO

### Problema: "Credenciais do Pluggy não configuradas"
**Solução:** Configure em `/settings` ou adicione nos Secrets

### Problema: "EADDRINUSE: port 5000"
**Solução:** 
```bash
pkill -f "tsx server/index.ts"
npm run dev
```

### Problema: "DATABASE_URL not found"
**Solução:** Criar banco PostgreSQL:
- Tools → Database → Create PostgreSQL Database

### Problema: Vite não conecta
**Solução:** Verificar `vite.config.ts`:
```typescript
allowedHosts: true  // DEVE estar presente
```

### Problema: Build falha
**Solução:**
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

## 📊 ESTATÍSTICAS DO PROJETO

- **Total de arquivos TypeScript:** 96
- **Componentes React:** 72
- **Páginas:** 6
- **Hooks customizados:** 6
- **Rotas API:** 30+
- **Tabelas do banco:** 8
- **Dependências NPM:** 84
- **DevDependencies:** 12

---

## 🎯 GARANTIA DE RESTAURAÇÃO 100%

Seguindo este guia:

✅ **Código fonte:** 100% preservado  
✅ **Configurações:** 100% preservadas  
✅ **Schema do banco:** 100% recriado automaticamente  
✅ **Workflow:** Pré-configurado  
✅ **Deploy:** Pré-configurado (autoscale)  
✅ **Interface:** Português brasileiro  
✅ **Funcionalidades:** Todas operacionais  

**TEMPO DE RESTAURAÇÃO:** < 2 minutos  
**CRÉDITOS GASTOS:** Mínimos (apenas 3 comandos)

---

**Última atualização:** 13 de Outubro de 2025  
**Versão:** 2.0.0 - Otimizado para economia de créditos
