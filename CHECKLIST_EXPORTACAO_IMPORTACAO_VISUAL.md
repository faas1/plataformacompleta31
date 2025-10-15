# ✅ CHECKLIST EXPORTAÇÃO/IMPORTAÇÃO - ZERO CRÉDITOS

## 📤 EXPORTAÇÃO (Preparação)

### ☑️ CREDENCIAIS (Salvar em arquivo local)
```
□ Pluggy Client ID
□ Pluggy Client Secret
□ Supabase URL
□ Supabase Anon Key
□ Google Calendar OAuth (se configurado)
□ N8N Webhook URL (se configurado)
```

**Como obter:**
- Pluggy: `/faturamento` → Configurações
- Supabase: `/configuracoes`
- Google: `/configuracoes`
- N8N: `/faturamento/anexos`

### ☑️ BACKUP BANCO DE DADOS (Se tem dados de produção)
```bash
□ pg_dump $DATABASE_URL > backup_postgres.sql
□ Baixar arquivo backup_postgres.sql via Files
```

### ☑️ BACKUP AUTOMAÇÕES (Se usa automações)
```bash
□ cat data/automation-state.json
□ Copiar conteúdo para automation-state-backup.json local
```

### ☑️ CÓDIGO
```
□ Opção A (Melhor): git push para GitHub
□ Opção B: ... → Download as zip
```

---

## 📥 IMPORTAÇÃO (0 Créditos)

### ☑️ PASSO 1: Importar do GitHub
```
□ Acessar: https://replit.com/import
□ Colar URL do repositório
□ ❌ PULAR o Agent (Skip / Import without setup)
```

### ☑️ PASSO 2: Criar Banco
```
□ Tools → Database
□ Create PostgreSQL Database
□ Aguardar criação (DATABASE_URL criado automaticamente)
```

### ☑️ PASSO 3: Setup Automatizado
```bash
□ npm install
□ npm run db:push
□ npm run dev
```

### ☑️ PASSO 4: Configurar Credenciais
```
□ Pluggy: /faturamento → Configurações → Colar Client ID e Secret
□ Supabase: /configuracoes → Colar URL e Anon Key
□ Google Calendar (opcional): /configuracoes
□ N8N (opcional): /faturamento/anexos
```

### ☑️ PASSO 5: Restaurar Dados (Se fez backup)
```bash
□ psql $DATABASE_URL < backup_postgres.sql
□ Restaurar data/automation-state.json (copiar conteúdo)
```

### ☑️ PASSO 6: Validar
```bash
□ bash validar-setup.sh
□ Acessar /faturamento
□ Acessar /dashboard
□ Testar funcionalidades principais
```

---

## 💰 ECONOMIA DE CRÉDITOS

| Tarefa | ❌ Com Agent | ✅ Manual |
|--------|--------------|-----------|
| Importar | 200-500 | 0 |
| Criar Banco | 200-500 | 0 |
| Setup Tabelas | 300-600 | 0 |
| Configurar | 300-600 | 0 |
| **TOTAL** | **1000-2200** | **0** |

---

## 🎯 GARANTIA DE PRESERVAÇÃO 100%

### ✅ Preservado Automaticamente:
- Todo código-fonte (src/, server/, shared/)
- Todas configurações (package.json, vite.config.ts, etc)
- Schema do banco (10 tabelas)
- Workflows
- Deployment config
- Documentação

### ⚙️ Reconfigurar Manualmente (5 min):
- Credenciais (Pluggy, Supabase, Google, N8N)
- Dados do banco (se fez backup)
- Estado das automações (se fez backup)

---

## 🚨 ERROS COMUNS

### ❌ "Let Agent set this up"
**NUNCA clique nisso!** → Gasta 1000-2000 créditos

### ❌ Usar Replit Secrets
**Não precisa!** → Configure pela interface web

### ❌ Esquecer backup do banco
**Se tem dados reais** → SEMPRE faça backup antes

### ❌ Esquecer automation-state.json
**Se usa automações** → Salve este arquivo antes

---

## 📊 TEMPO ESTIMADO

| Tarefa | Tempo |
|--------|-------|
| Exportação (preparação) | 5-10 min |
| Importação (setup) | 3-5 min |
| Reconfiguração | 5 min |
| **TOTAL** | **15 min** |

---

## 🆘 AJUDA RÁPIDA

**Problema:** Agent pedindo para configurar
**Solução:** PULE! Use este checklist

**Problema:** DATABASE_URL não existe
**Solução:** Tools → Database → Create PostgreSQL

**Problema:** Tabelas não existem
**Solução:** `npm run db:push`

**Problema:** Credenciais não salvam
**Solução:** Configure pela interface (/faturamento, /configuracoes)

**Problema:** Workspace vazio
**Solução:** `node setup-replit-import.mjs`

---

## 📚 DOCUMENTAÇÃO COMPLETA

Para detalhes completos, consulte:

- **ECONOMIA_CREDITOS_MASTER.md** - Índice master
- **GUIA_EXPORTACAO_ZERO_CREDITOS.md** - Guia detalhado
- **IMPORTACAO_ZERO_CREDITOS_SIMPLES.md** - Guia visual simples
- **replit.md** - Instruções no topo do arquivo

---

## ✨ RESULTADO FINAL

✅ Plataforma 100% preservada  
✅ Todas automações funcionando  
✅ Todos dados restaurados  
✅ 0 créditos gastos  
✅ 15 minutos de trabalho  

**🎉 ECONOMIA: 1000-2200 CRÉDITOS!**
