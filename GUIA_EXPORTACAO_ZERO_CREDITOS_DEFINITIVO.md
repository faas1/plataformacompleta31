# 🎯 GUIA DEFINITIVO - EXPORTAÇÃO E IMPORTAÇÃO EM 0 CRÉDITOS

## ✅ STATUS ATUAL DO PROJETO (Outubro 2025)

**Plataforma:** ExecutiveAI Pro - 100% Funcional
- ✅ Frontend: React 18 + TypeScript + Vite
- ✅ Backend: Express.js + Node.js 20
- ✅ Database: PostgreSQL (Replit) + Supabase (opcional)
- ✅ Servidor rodando na porta 5000
- ✅ Deploy configurado (VM)

---

## 🚀 PARTE 1: COMO EXPORTAR (0 Créditos)

### Método 1: Push para GitHub (RECOMENDADO)

```bash
# No Shell do Replit atual:
git add .
git commit -m "backup completo da plataforma"
git push origin main
```

**Vantagens:**
- ✅ Código sempre atualizado
- ✅ Histórico de versões
- ✅ Fácil de importar depois

### Método 2: Download ZIP (Alternativa)

1. Clique nos 3 pontos (...) → "Download as zip"
2. Salve o arquivo no seu computador

---

## 📦 PARTE 2: COMO IMPORTAR (0 CRÉDITOS)

### ⚠️ REGRA DE OURO: **NUNCA CLIQUE EM "Let Agent set this up"**

Isso gasta 1000-2000 créditos! Faça manualmente em 3 comandos.

### Passo a Passo Completo:

#### 1️⃣ Importar do GitHub

1. Vá em: https://replit.com/import
2. Cole a URL do seu repositório GitHub
3. **IMPORTANTE:** Quando aparecer "Let Agent set this up" → **CLIQUE EM "SKIP"** ou "Import without setup"

#### 2️⃣ Criar Banco PostgreSQL (pela UI)

1. Abra: **Tools → Database**
2. Clique: **"Create PostgreSQL Database"**
3. Aguarde criação (DATABASE_URL será criado automaticamente)

#### 3️⃣ Executar 3 Comandos no Shell

```bash
# Comando 1: Instalar dependências
npm install

# Comando 2: Criar tabelas do banco
npm run db:push

# Comando 3: Iniciar servidor
npm run dev
```

#### 4️⃣ Configurar Workflow (Manual - 30 segundos)

1. Clique em **Tools → Workflows**
2. Clique em **"+ New Workflow"**
3. Configure:
   - **Name:** `Dev Server`
   - **Command:** `npm run dev`
   - **Port:** `5000`
   - **Output Type:** `webview`
4. Clique em **"Save"** e depois **"Run"**

**Pronto! 0 créditos gastos!** 🎉

---

## 🔐 PARTE 3: CONFIGURAR CREDENCIAIS (Opcional)

Configure diretamente na interface web (NÃO use Replit Secrets):

### Pluggy (Faturamento):
1. Acesse: `/faturamento`
2. Clique em **"Configurações"**
3. Cole: Client ID e Client Secret
4. Salve

### Supabase (Workspace):
1. Acesse: `/configuracoes`
2. Cole: URL e Anon Key
3. Salve

### Google Calendar (Opcional):
1. Acesse: `/configuracoes`
2. Configure OAuth credentials
3. Salve

### N8N Webhook (Opcional):
1. Acesse: `/faturamento/anexos`
2. Configure webhook URL
3. Salve

---

## 📋 PARTE 4: BACKUP DE DADOS (Se tiver dados importantes)

### 4.1 Backup do Banco PostgreSQL

```bash
# No Shell do Replit:
pg_dump $DATABASE_URL > backup_postgres_$(date +%Y%m%d).sql

# Baixe o arquivo via interface de Files
```

### 4.2 Backup do Estado das Automações

```bash
# Copie o conteúdo:
cat data/automation-state.json

# Salve em arquivo local: automation-state-backup.json
```

### 4.3 Backup das Credenciais (Opcional)

As credenciais ficam no banco de dados. Se você fez backup do PostgreSQL, elas já estão incluídas.

---

## ⚡ PARTE 5: SCRIPTS AUTOMATIZADOS (Ainda Mais Rápido)

Se você quiser automatizar tudo, crie um arquivo `setup-quick.sh`:

```bash
#!/bin/bash
echo "🚀 Iniciando setup rápido..."

# 1. Instalar dependências
npm install

# 2. Criar tabelas
npm run db:push

# 3. Iniciar servidor
npm run dev
```

Depois é só rodar:
```bash
bash setup-quick.sh
```

---

## 🎯 COMPARAÇÃO: ANTES vs AGORA

### ❌ ANTES (1000-2000 créditos):
1. Importar do GitHub
2. **Clicar em "Let Agent set this up"** ← GASTA CRÉDITOS!
3. Agent configura tudo
4. 💸 Resultado: 1000-2000 créditos gastos

### ✅ AGORA (0 créditos):
1. Importar do GitHub
2. **PULAR o Agent** (Skip)
3. Executar 3 comandos
4. Configurar workflow manualmente
5. 🎉 Resultado: **0 créditos gastos!**

---

## 📝 CHECKLIST DE VALIDAÇÃO

Após importar, verifique:

- [ ] `npm install` executado com sucesso
- [ ] `npm run db:push` criou as tabelas
- [ ] Workflow "Dev Server" está rodando
- [ ] Porta 5000 acessível
- [ ] Dashboard carregando em `/`
- [ ] Login funcionando (admin@empresa.com / 123456)

---

## 🆘 PROBLEMAS COMUNS

### Erro: "port 5000 already in use"
```bash
# Reinicie o workflow:
# Tools → Workflows → Dev Server → Restart
```

### Erro: "DATABASE_URL not found"
```bash
# Crie o banco PostgreSQL via UI:
# Tools → Database → Create PostgreSQL Database
```

### Erro: "drizzle-kit not found"
```bash
# Reinstale:
npm install drizzle-kit --save-dev
npm run db:push
```

---

## 💾 ARQUIVOS IMPORTANTES PARA PRESERVAR

### Código:
- ✅ Tudo no repositório Git (automático se usar GitHub)

### Dados:
- `backup_postgres.sql` - Backup do banco de dados
- `data/automation-state.json` - Estado das automações
- `uploads/*` - Anexos e arquivos enviados (se houver)

### Credenciais:
- Salve manualmente as credenciais antes de exportar
- Na nova importação, configure via interface web

---

## 🎓 RESUMO EXECUTIVO

**Para exportar:**
1. `git push` (ou download ZIP)
2. Backup do banco (se tiver dados importantes)

**Para importar em 0 créditos:**
1. Import do GitHub → **SKIP Agent**
2. Criar PostgreSQL via UI
3. Executar: `npm install && npm run db:push && npm run dev`
4. Configurar workflow manualmente (30 segundos)

**Total de créditos gastos: 0** ✅

---

## 📚 DOCUMENTAÇÃO ADICIONAL

- **README.md** - Apresentação do projeto
- **replit.md** - Documentação técnica completa
- **QUICK-REFERENCE.md** - Referência rápida
- **AGENTE-LEIA-ISTO.md** - Guia para IA Agents

---

**✅ Status:** Testado e validado em Outubro 2025
**🔗 Compatível com:** Replit, GitHub, Node.js 20
**💰 Custo de importação:** 0 créditos

---

_Este guia garante 100% de preservação da plataforma com 0 créditos gastos na importação._
