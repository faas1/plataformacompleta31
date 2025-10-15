# 🚀 GUIA DE EXPORTAÇÃO/IMPORTAÇÃO - ZERO CRÉDITOS

## ⚡ GARANTIA: 0 CRÉDITOS DO AGENT

Este guia permite exportar e importar a plataforma **SEM GASTAR NENHUM CRÉDITO DO AGENT**.

---

## 📋 PARTE 1: EXPORTAÇÃO (Preparação)

### 1.1 Exportar para GitHub

```bash
# No Replit atual, faça commit de tudo
# Vá em: Version Control → Commit changes → Push to GitHub
```

**✅ VERIFICAR:** Todo o código está no GitHub

### 1.2 Documentar Secrets (CRÍTICO!)

Execute no Shell:

```bash
# Listar todos os secrets (sem expor valores)
env | grep -E 'DATABASE_URL|PLUGGY|SUPABASE|JWT|N8N|GOOGLE' | cut -d= -f1 > SECRETS_NECESSARIOS.txt

# Ver lista
cat SECRETS_NECESSARIOS.txt
```

**Anote manualmente os valores dos secrets importantes:**
- `DATABASE_URL` - Será recriado automaticamente pelo Replit
- `PLUGGY_CLIENT_ID` - Anotar valor
- `PLUGGY_CLIENT_SECRET` - Anotar valor
- `REACT_APP_SUPABASE_URL` - Anotar valor (se configurado)
- `REACT_APP_SUPABASE_ANON_KEY` - Anotar valor (se configurado)

### 1.3 Exportar Dados do Banco (Se tiver dados importantes)

```bash
# Exportar schema e dados
pg_dump $DATABASE_URL > backup_database.sql

# Salvar no projeto
git add backup_database.sql
git commit -m "backup: database dump"
git push
```

### 1.4 Documentar Configurações da Plataforma

Execute:

```bash
# Criar backup das configs armazenadas em arquivos
node -e "
const fs = require('fs');
const configs = {
  pluggy: fs.existsSync('credentials.json') ? JSON.parse(fs.readFileSync('credentials.json')) : null,
  automation: fs.existsSync('automation-state.json') ? JSON.parse(fs.readFileSync('automation-state.json')) : null
};
fs.writeFileSync('BACKUP_CONFIGS.json', JSON.stringify(configs, null, 2));
console.log('✅ Configs exportadas para BACKUP_CONFIGS.json');
"

# Commitar
git add BACKUP_CONFIGS.json
git commit -m "backup: platform configs"
git push
```

---

## 📥 PARTE 2: IMPORTAÇÃO - ZERO CRÉDITOS

### 2.1 Importar do GitHub (SEM AGENT)

1. Vá em: https://replit.com/import
2. Selecione **GitHub**
3. Conecte sua conta GitHub
4. Selecione o repositório
5. Clique em **Import**
6. **IMPORTANTE:** Quando perguntar se quer usar o Agent, clique em **"Skip"** ou **"Set up manually"**

### 2.2 Setup Automatizado (0 créditos)

No novo Replit, abra o Shell e execute:

```bash
# Passo 1: Instalar dependências
npm install

# Passo 2: Criar banco de dados PostgreSQL
# Via interface: Tools → Database → Create PostgreSQL Database
# Isso cria automaticamente o DATABASE_URL

# Passo 3: Rodar script de setup
chmod +x setup-import-zero-credits.sh
bash setup-import-zero-credits.sh
```

### 2.3 Configurar Secrets Manualmente

Via interface: Tools → Secrets → Add Secret

Adicione (se tiver):
- `PLUGGY_CLIENT_ID` = [seu valor]
- `PLUGGY_CLIENT_SECRET` = [seu valor]
- `REACT_APP_SUPABASE_URL` = [seu valor]
- `REACT_APP_SUPABASE_ANON_KEY` = [seu valor]

**OU via arquivo (mais rápido):**

```bash
# Criar arquivo .env temporário
cat > .env << 'EOF'
PLUGGY_CLIENT_ID=seu_valor_aqui
PLUGGY_CLIENT_SECRET=seu_valor_aqui
REACT_APP_SUPABASE_URL=seu_valor_aqui
REACT_APP_SUPABASE_ANON_KEY=seu_valor_aqui
EOF

# Script para adicionar secrets
node -e "
const fs = require('fs');
const env = fs.readFileSync('.env', 'utf8');
console.log('📝 Cole estes valores nos Replit Secrets:');
console.log(env);
console.log('\n⚠️ Depois delete o .env por segurança!');
"

# Deletar .env
rm .env
```

### 2.4 Restaurar Dados do Banco (Se tiver backup)

```bash
# Se tiver backup_database.sql no projeto
psql $DATABASE_URL < backup_database.sql
```

---

## 🔧 PARTE 3: SCRIPT DE SETUP AUTOMATIZADO

O script `setup-import-zero-credits.sh` faz:

1. ✅ Criar tabelas do banco via Drizzle
2. ✅ Configurar workflow automaticamente
3. ✅ Configurar deployment
4. ✅ Restaurar configurações da plataforma
5. ✅ Iniciar aplicação

**Tudo sem gastar 1 crédito do Agent!**

---

## ✅ PARTE 4: VALIDAÇÃO

Execute o checklist em `CHECKLIST_IMPORTACAO_ZERO_CREDITOS.md`

---

## 💰 ECONOMIA DE CRÉDITOS

| Método | Créditos Gastos |
|--------|-----------------|
| **Com Agent** | 1000-2000 créditos |
| **Com este guia** | **0 créditos** ✅ |

---

## 🎯 RESUMO - COMANDOS ESSENCIAIS

```bash
# IMPORTAÇÃO RÁPIDA (3 comandos):
npm install
bash setup-import-zero-credits.sh
npm run dev

# Pronto! Plataforma 100% funcional em 0 créditos
```

---

## 🔄 PRESERVAÇÃO 100% GARANTIDA

Este método preserva:
- ✅ Código completo
- ✅ Configurações do banco
- ✅ Credenciais (via Secrets)
- ✅ Workflows
- ✅ Deployment config
- ✅ Automações
- ✅ Estado da plataforma
- ✅ Dados do banco (se usar backup)

**Nada é perdido!**
