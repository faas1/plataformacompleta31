# 📋 ARQUIVOS CRÍTICOS DA PLATAFORMA

> **OBJETIVO:** Lista completa de arquivos essenciais para verificar antes de exportar

---

## ✅ CHECKLIST PRÉ-EXPORTAÇÃO

### 1. Frontend - Client (26 arquivos principais)

#### 📄 Páginas (6 arquivos)
- [ ] `client/src/pages/Home.tsx` - Página inicial com Pluggy Connect
- [ ] `client/src/pages/Dashboard.tsx` - Dashboard geral
- [ ] `client/src/pages/BankDashboard.tsx` - Dashboard por banco
- [ ] `client/src/pages/Attachments.tsx` - Gestão de anexos
- [ ] `client/src/pages/Settings.tsx` - Configurações Pluggy/Supabase
- [ ] `client/src/pages/not-found.tsx` - Página 404

#### 🧩 Componentes de Negócio (14 arquivos)
- [ ] `client/src/components/CustomPluggyConnect.tsx` - Widget Pluggy customizado
- [ ] `client/src/components/PluggyModal.tsx` - Modal de conexão bancária
- [ ] `client/src/components/Sidebar.tsx` - Menu lateral
- [ ] `client/src/components/Layout.tsx` - Layout da aplicação
- [ ] `client/src/components/Header.tsx` - Cabeçalho
- [ ] `client/src/components/BankSelector.tsx` - Seletor de bancos
- [ ] `client/src/components/TransactionsTable.tsx` - Tabela de transações
- [ ] `client/src/components/BillsTable.tsx` - Tabela de faturas
- [ ] `client/src/components/ImageUploader.tsx` - Upload de imagens
- [ ] `client/src/components/CategoryPieChart.tsx` - Gráfico de categorias
- [ ] `client/src/components/MonthlyProjectionsCard.tsx` - Projeções mensais
- [ ] `client/src/components/InstallmentsBreakdown.tsx` - Detalhes de parcelamentos
- [ ] `client/src/components/DataCollectionProgress.tsx` - Progresso de coleta
- [ ] `client/src/components/FilesList.tsx` - Lista de arquivos

#### 🎣 Hooks Customizados (6 arquivos)
- [ ] `client/src/hooks/useBankingData.ts` - Hook de dados bancários
- [ ] `client/src/hooks/useCachedData.ts` - Hook de cache
- [ ] `client/src/hooks/useAttachments.ts` - Hook de anexos
- [ ] `client/src/hooks/useFiles.ts` - Hook de arquivos
- [ ] `client/src/hooks/use-toast.ts` - Hook de notificações
- [ ] `client/src/hooks/use-mobile.tsx` - Hook de responsividade

---

### 2. Backend - Server (6 arquivos principais)

- [ ] `server/index.ts` - **CRÍTICO** - Servidor Express principal
- [ ] `server/routes.ts` - **CRÍTICO** - Todas as rotas API (30+ endpoints)
- [ ] `server/billing-service.ts` - **CRÍTICO** - Lógica de faturas e parcelamentos
- [ ] `server/db.ts` - **CRÍTICO** - Conexão PostgreSQL via Drizzle
- [ ] `server/storage.ts` - Upload e gestão de arquivos
- [ ] `server/vite.ts` - Middleware Vite SSR para desenvolvimento

---

### 3. Shared - Código Compartilhado (2 arquivos)

- [ ] `shared/db-schema.ts` - **CRÍTICO** - Schema completo do banco (8 tabelas)
- [ ] `shared/schema.ts` - Schema adicional

---

### 4. Configuração - Root (12 arquivos críticos)

#### Essenciais (não podem faltar)
- [ ] `package.json` - **CRÍTICO** - Todas as dependências e scripts
- [ ] `package-lock.json` - **CRÍTICO** - Lock de versões
- [ ] `vite.config.ts` - **CRÍTICO** - Config Vite (allowedHosts!)
- [ ] `drizzle.config.ts` - **CRÍTICO** - Config Drizzle ORM
- [ ] `tailwind.config.ts` - Config Tailwind CSS
- [ ] `tsconfig.json` - Config TypeScript base
- [ ] `tsconfig.server.json` - Config TypeScript server
- [ ] `tsconfig.app.json` - Config TypeScript app
- [ ] `components.json` - Config shadcn/ui

#### Importantes
- [ ] `postcss.config.js` - Config PostCSS
- [ ] `eslint.config.js` - Config ESLint
- [ ] `.replit` - Workflow Replit (se existe)

---

### 5. HTML Base (1 arquivo)

- [ ] `client/index.html` - **CRÍTICO** - HTML base da aplicação

---

### 6. Documentação (6 arquivos principais)

- [ ] `README.md` - Documentação principal
- [ ] `replit.md` - **CRÍTICO** - Documentação Replit
- [ ] `SETUP_RAPIDO_REPLIT.md` - **CRÍTICO** - Guia de economia de créditos
- [ ] `GUIA_EXPORTACAO_RAPIDA.md` - Guia de exportação
- [ ] `ARQUIVOS_CRITICOS.md` - Este arquivo
- [ ] `docs/` - Pasta com 30+ arquivos de documentação

---

### 7. Migrações do Banco (2 arquivos)

- [ ] `migrations/0000_tired_human_robot.sql` - Migração inicial
- [ ] `migrations/meta/_journal.json` - Journal de migrações

---

## 📊 CONTAGEM DE ARQUIVOS

### Por Tipo
```
TypeScript/TSX:     96 arquivos
Configuração:       12 arquivos
Documentação:       30+ arquivos
Migrações:          2 arquivos
HTML:               1 arquivo
```

### Por Diretório
```
client/src/:        86 arquivos
server/:            6 arquivos
shared/:            2 arquivos
docs/:              30+ arquivos
root:               12 arquivos
migrations/:        2 arquivos
```

---

## 🔍 COMANDO DE VERIFICAÇÃO RÁPIDA

Execute antes de exportar:

```bash
# Contar arquivos TypeScript (deve retornar ~96)
find client server shared -type f \( -name "*.ts" -o -name "*.tsx" \) | wc -l

# Verificar estrutura de diretórios
ls -la | grep -E "client|server|shared|docs|migrations"

# Verificar arquivos críticos do root
ls -la | grep -E "package.json|vite.config.ts|drizzle.config.ts|tsconfig"

# Verificar componentes shadcn/ui (deve retornar 51)
ls -1 client/src/components/ui/*.tsx | wc -l

# Verificar páginas (deve retornar 6)
ls -1 client/src/pages/*.tsx | wc -l

# Verificar backend (deve retornar 6)
ls -1 server/*.ts | wc -l
```

---

## ⚠️ ARQUIVOS QUE **NÃO** SÃO EXPORTADOS

Estes arquivos/pastas são criados automaticamente e **NÃO** devem estar no ZIP:

- ❌ `node_modules/` - Recriado com `npm install`
- ❌ `dist/` - Recriado com `npm run build`
- ❌ `.vite/` - Cache do Vite
- ❌ `.cache/` - Cache geral
- ❌ `uploads/` - Arquivos de usuário (backup separado se necessário)
- ❌ `.env` - Secrets (salvar separadamente)

---

## 📦 ESTRUTURA MÍNIMA OBRIGATÓRIA

Para restauração 100%, o ZIP DEVE conter:

```
projeto.zip
├── client/
│   ├── src/
│   │   ├── components/ (72 arquivos)
│   │   ├── pages/ (6 arquivos)
│   │   ├── hooks/ (6 arquivos)
│   │   ├── lib/ (5 arquivos)
│   │   ├── App.tsx
│   │   └── main.tsx
│   └── index.html
├── server/
│   ├── index.ts
│   ├── routes.ts
│   ├── billing-service.ts
│   ├── db.ts
│   ├── storage.ts
│   └── vite.ts
├── shared/
│   ├── db-schema.ts
│   └── schema.ts
├── migrations/
│   ├── 0000_tired_human_robot.sql
│   └── meta/
├── docs/ (30+ arquivos)
├── package.json
├── package-lock.json
├── vite.config.ts
├── drizzle.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── tsconfig.server.json
├── tsconfig.app.json
├── components.json
├── README.md
├── replit.md
└── SETUP_RAPIDO_REPLIT.md
```

---

## ✅ VALIDAÇÃO FINAL

Antes de baixar o ZIP:

1. Execute os comandos de verificação acima
2. Confirme que todos os checkboxes estão marcados
3. Verifique se `SETUP_RAPIDO_REPLIT.md` existe
4. Salve credenciais Pluggy separadamente
5. Baixe o ZIP

Após importar no novo Replit:

1. Execute `npm install`
2. Execute `npm run db:push`
3. Execute `npm run dev`
4. Verifique interface em português
5. Configure credenciais em `/settings`

---

**GARANTIA:** Seguindo esta lista, você terá **100% de restauração** com **mínimo de créditos gastos**!

**Última atualização:** 13 de Outubro de 2025  
**Versão:** 1.0.0
