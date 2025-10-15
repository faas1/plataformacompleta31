# 🚀 Guia de Exportação/Importação - ZERO Créditos

## ⚡ Exportação Completa (5 minutos, ZERO créditos)

### 1. Salvar Credenciais Manualmente

**Importante:** O Replit Agent NÃO precisa fazer isso - você mesmo salva em um arquivo local.

Acesse a interface e copie:

**A. Pluggy (Faturamento):**
- Acesse: `/faturamento` → Configurações
- Copie: `Client ID` e `Client Secret`
- Salve em: `credenciais_pluggy.txt`

**B. Supabase (Workspace):**
- Acesse: `/configuracoes`
- Copie: `URL` e `Anon Key`
- Salve em: `credenciais_supabase.txt`

**C. Google Calendar (se configurado):**
- Acesse: `/configuracoes`
- Copie as credenciais OAuth
- Salve em: `credenciais_google.txt`

**D. Webhook N8N (se configurado):**
- Acesse: `/faturamento/anexos`
- Copie o webhook URL
- Salve em: `credenciais_n8n.txt`

### 2. Exportar Código

**Via Replit UI:**
1. Clique nos 3 pontos (...) no canto superior direito
2. "Download as zip"
3. Pronto! Você tem todo o código

**Arquivos importantes que VÊM no ZIP:**
```
✅ src/ - Frontend completo
✅ server/ - Backend completo  
✅ shared/ - Schemas
✅ package.json - Dependências
✅ vite.config.ts - Config Vite
✅ drizzle.config.ts - Config DB
✅ start.sh - Script de inicialização
✅ Toda documentação (.md)
```

### 3. Backup do Banco PostgreSQL (OBRIGATÓRIO para dados de produção)

**⚠️ IMPORTANTE: Se você tem dados reais (clientes, transações, faturas), este passo é OBRIGATÓRIO!**

```bash
# No terminal do Replit atual, execute:
pg_dump $DATABASE_URL > backup_postgres.sql
```

Depois baixe o arquivo `backup_postgres.sql` pelo Replit Files.

**Tabelas que contêm seus dados:**
- `cached_transactions` - Transações bancárias
- `cached_invoices` - Faturas de cartão
- `pluggy_items` - Conexões bancárias
- `files` - Arquivos processados
- `attachments` - Anexos/recibos

### 4. Backup do Estado das Automações (OBRIGATÓRIO para automações)

**⚠️ CRÍTICO: Preserva o estado das automações de WhatsApp e detecção de clientes!**

```bash
# Download do arquivo de estado
cat data/automation-state.json
```

**Copie o conteúdo** e salve em `automation-state-backup.json` local.

**O que este arquivo contém:**
- Clientes já processados
- Conversas registradas
- Estado da última execução
- Configurações de automação

---

## 📥 Importação Completa (3 comandos, ZERO créditos)

### 1. Criar Novo Replit

1. Crie um novo Replit vazio
2. Faça upload do ZIP exportado
3. Descompacte tudo

### 2. Executar 3 Comandos Mágicos

```bash
# Comando 1: Instalar dependências
npm install

# Comando 2: Criar tabelas do PostgreSQL
npm run db:push

# Comando 3: Iniciar servidor
npm run dev
```

**Pronto! Aplicação rodando em 3 comandos.**

### 3. Reconfigurar Credenciais via Interface

**NÃO use Secrets do Replit! Configure via interface mesmo:**

1. **Pluggy**: Acesse `/faturamento` → Configurações → Cole Client ID e Secret
2. **Supabase**: Acesse `/configuracoes` → Cole URL e Anon Key  
3. **Google Calendar**: Acesse `/configuracoes` → Configure OAuth
4. **N8N Webhook**: Acesse `/faturamento/anexos` → Configure webhook

### 4. Restaurar Estado das Automações (OBRIGATÓRIO se usava automações)

```bash
# Criar diretório se não existir
mkdir -p data

# Restaurar arquivo de estado
cat > data/automation-state.json << 'EOF'
{cole aqui o conteúdo do backup}
EOF
```

Ou simplesmente copie o conteúdo de `automation-state-backup.json` para `data/automation-state.json` via Replit Files.

### 5. Restaurar Backup PostgreSQL (OBRIGATÓRIO se tem dados)

```bash
psql $DATABASE_URL < backup_postgres.sql
```

**Atenção:** Execute isto APÓS `npm run db:push` para não sobrescrever os dados.

---

## 🎯 Por Que ZERO Créditos?

| Ação | Créditos Gastos | Explicação |
|------|-----------------|------------|
| Salvar credenciais manualmente | **0** | Você copia/cola, não o Agent |
| Download ZIP pelo Replit UI | **0** | Função nativa do Replit |
| Upload ZIP no novo Replit | **0** | Função nativa do Replit |
| `npm install` | **0** | Comando manual no terminal |
| `npm run db:push` | **0** | Comando manual no terminal |
| `npm run dev` | **0** | Comando manual no terminal |
| Reconfigurar credenciais | **0** | Você faz pela interface |

**Total: 0 créditos gastos** ✅

---

## ⚙️ Configurações Automáticas do Replit

O Replit já cria automaticamente:

✅ `DATABASE_URL` - PostgreSQL gratuito  
✅ `PORT=5000` - Porta do servidor  
✅ Workflow "Dev Server" (já existe no projeto)  
✅ Deploy config (já configurado como VM)

**Você NÃO precisa:**
- ❌ Criar database manualmente
- ❌ Configurar workflow
- ❌ Configurar deploy
- ❌ Pedir ao Agent para fazer nada

---

## 📋 Checklist Rápido

### Exportação:
- [ ] Copiar credenciais Pluggy para arquivo local
- [ ] Copiar credenciais Supabase para arquivo local
- [ ] Copiar credenciais Google Calendar (se usar)
- [ ] Copiar webhook N8N (se usar)
- [ ] **OBRIGATÓRIO:** Backup estado automações: `cat data/automation-state.json`
- [ ] **OBRIGATÓRIO (se tem dados):** Backup PostgreSQL: `pg_dump $DATABASE_URL > backup.sql`
- [ ] Download ZIP pelo Replit

### Importação:
- [ ] Criar novo Replit
- [ ] Upload e descompactar ZIP
- [ ] Executar: `npm install`
- [ ] Executar: `npm run db:push`
- [ ] **OBRIGATÓRIO (se usava):** Restaurar `data/automation-state.json`
- [ ] **OBRIGATÓRIO (se tem dados):** Restaurar backup: `psql $DATABASE_URL < backup.sql`
- [ ] Executar: `npm run dev`
- [ ] Reconfigurar credenciais pela interface
- [ ] **OBRIGATÓRIO (se usa N8N):** Reconfigurar webhook N8N para apontar para o novo Replit

---

## 🔑 Onde Ficam as Credenciais?

**No PostgreSQL local do Replit:**

```sql
-- Pluggy
SELECT * FROM pluggy_config;

-- Supabase  
SELECT * FROM supabase_config;

-- N8N Webhook
SELECT * FROM n8n_config;
```

**Como o sistema funciona:**
1. Você configura via interface (`/faturamento`, `/configuracoes`)
2. Sistema salva no PostgreSQL local
3. Backend lê do PostgreSQL (não de .env)

**Por isso:**
- ✅ Sempre funciona após `npm run db:push`
- ✅ Não depende de Secrets do Replit
- ✅ Você só reconfigura pela interface

---

## 🆘 Troubleshooting

### Problema: "Credenciais não encontradas"

**Solução:** Configure pela interface novamente:
- `/faturamento` → Configurações (Pluggy)
- `/configuracoes` (Supabase, Google)

### Problema: "Tabelas não existem"

**Solução:**
```bash
npm run db:push
```

### Problema: "Workspace vazio"

**Solução:** Configure Supabase em `/configuracoes` ou use o script:
```bash
node setup-replit-import.mjs
```

---

## 📊 Comparação de Métodos

| Método | Créditos | Tempo | Complexidade |
|--------|----------|-------|--------------|
| **Pedir Agent exportar** | 1000-2000 | 30min | Alta |
| **Este guia (manual)** | **0** | 5min | Baixa |

---

## ✅ Garantias

Seguindo este guia você terá:

✅ **100% do código** - Todo src/, server/, shared/  
✅ **100% das configurações** - Vite, Drizzle, Deploy  
✅ **100% das dependências** - package.json completo  
✅ **100% da documentação** - Todos os .md  
✅ **Estrutura de tabelas** - Schema Drizzle sincronizado  
✅ **Credenciais preservadas** - Salvas localmente  

**Único passo manual:** Reconfigurar credenciais pela interface (2 minutos)

---

**Criado em:** 14 de Outubro de 2025  
**Economia:** De 1000-2000 créditos → **0 créditos** 🎉
