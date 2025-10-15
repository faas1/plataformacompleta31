# ✅ CHECKLIST - EXPORTAÇÃO E IMPORTAÇÃO

## 📤 ANTES DE EXPORTAR

### Backup de Código:
- [ ] Push para GitHub: `git push origin main`
- [ ] OU Download ZIP: 3 pontos (...) → "Download as zip"

### Backup de Dados (se necessário):
- [ ] Backup PostgreSQL: `pg_dump $DATABASE_URL > backup.sql`
- [ ] Backup automações: `cat data/automation-state.json > automation-backup.json`
- [ ] Copiar credenciais salvas (Pluggy, Supabase, Google, N8N)

### Documentação:
- [ ] Ler `GUIA_EXPORTACAO_ZERO_CREDITOS_DEFINITIVO.md`
- [ ] Ler `COMANDOS_IMPORTACAO_RAPIDA.md`

---

## 📥 IMPORTAÇÃO (0 CRÉDITOS)

### Passo 1: Import do GitHub
- [ ] Ir em: https://replit.com/import
- [ ] Colar URL do repositório
- [ ] **⚠️ PULAR/SKIP "Let Agent set this up"** (CRÍTICO!)

### Passo 2: Criar PostgreSQL
- [ ] Tools → Database
- [ ] "Create PostgreSQL Database"
- [ ] Aguardar criação

### Passo 3: Executar Comandos
- [ ] `npm install`
- [ ] `npm run db:push`
- [ ] `npm run dev`

### Passo 4: Configurar Workflow (Manual)
- [ ] Tools → Workflows → + New Workflow
- [ ] Name: `Dev Server`
- [ ] Command: `npm run dev`
- [ ] Port: `5000`
- [ ] Save e Run

---

## 🔐 CONFIGURAR CREDENCIAIS (Opcional)

### Via Interface Web:
- [ ] **Pluggy:** `/faturamento` → Configurações
- [ ] **Supabase:** `/configuracoes`
- [ ] **Google Calendar:** `/configuracoes`
- [ ] **N8N Webhook:** `/faturamento/anexos`

---

## ✅ VALIDAÇÃO FINAL

### Verificar:
- [ ] Dashboard carrega em `/`
- [ ] Login funciona (admin@empresa.com / 123456)
- [ ] Workflow "Dev Server" está RUNNING
- [ ] Porta 5000 acessível
- [ ] Sem erros nos logs

### Restaurar Dados (se necessário):
- [ ] Restaurar banco: `psql $DATABASE_URL < backup.sql`
- [ ] Restaurar automações: copiar para `data/automation-state.json`

---

## 💰 RESULTADO

**Total de créditos gastos:** 0 ✅

**Tempo total:** 5-10 minutos

**Status da plataforma:** 100% preservada
