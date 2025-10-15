# 🤖 GUIA PARA O AGENTE IA - LEIA ISTO PRIMEIRO

## 📁 Estrutura de Arquivos de Setup

Quando você importar este projeto no Replit pela primeira vez, use estes arquivos:

### 1️⃣ **replit.md** ⭐ PRINCIPAL
- **Leia PRIMEIRO** - Instruções completas no topo do arquivo
- Seção "🤖 INSTRUÇÕES CRÍTICAS PARA O AGENTE IA"
- Contém o passo-a-passo completo

### 2️⃣ **setup-replit-import.mjs** ⚡ SCRIPT AUTOMÁTICO
- **Execute este script** após pedir as credenciais ao usuário
- Faz TUDO automaticamente:
  - Cria 3 tabelas workspace no Supabase
  - Configura RLS e políticas
  - **RECARREGA o schema cache do PostgREST** (crítico!)
  
```bash
node setup-replit-import.mjs
```

### 3️⃣ **SETUP_SUPABASE.md** 📖 DOCUMENTAÇÃO
- Guia simplificado para humanos e agentes
- Explica o processo manual se necessário

### 4️⃣ **reload-workspace-schema.mjs** 🔄 LEGACY
- Script antigo (mantido para compatibilidade)
- Use `setup-replit-import.mjs` ao invés deste

---

## 🎯 FLUXO COMPLETO DE IMPORTAÇÃO

```
1. Importou do GitHub → Leia replit.md (topo)
                          ↓
2. Execute npm install
                          ↓
3. Execute: node setup-replit-import.mjs
                          ↓
4. Configure workflow "Dev Server"
                          ↓
5. Inicie e verifique logs
                          ↓
6. Tire screenshot de /
                          ↓
7. Configure deploy
                          ↓
8. ✅ COMPLETO!
```

---

## ⚠️ PROBLEMAS COMUNS E SOLUÇÕES

### Erro PGRST205: "Could not find table in schema cache"

**Causa:** O PostgREST não conhece as tabelas novas.

**Solução:**
```bash
node setup-replit-import.mjs
# Aguarde 10 segundos
# Reinicie o workflow
```

### Workspace carregando vazio

**Causa:** Tabelas não existem ou schema cache não foi recarregado.

**Solução:**
```bash
node setup-replit-import.mjs
```

### "DATABASE_URL not configured"

**Causa:** Replit PostgreSQL não foi criado.

**Solução:**
1. O DATABASE_URL já deve existir automaticamente no Replit
2. Se não existir, crie um database PostgreSQL via Replit
3. Execute o script novamente

---

## 💡 POR QUE O SCHEMA CACHE É CRÍTICO?

O **PostgREST** (API REST do Supabase) mantém um **cache do schema** do banco de dados. 

Quando você:
1. Cria uma nova tabela no PostgreSQL ✅
2. A API do Supabase NÃO detecta automaticamente ❌
3. Você precisa executar: `NOTIFY pgrst, 'reload schema';` ✅

**SEM** recarregar o cache:
- Erro: `PGRST205: Could not find the table in the schema cache`
- As tabelas existem no banco, mas a API não as enxerga

**COM** o cache recarregado:
- Tudo funciona perfeitamente ✅
- Workspace salva dados no Supabase ✅

O script `setup-replit-import.mjs` faz isso automaticamente.

---

## 📊 Tabelas Workspace Criadas

### workspace_pages
- Páginas e documentos estilo Notion
- Suporta blocos, propriedades, cover, ícone

### workspace_databases  
- Tabelas personalizáveis com múltiplas views
- Colunas, linhas, filtros, ordenação

### workspace_boards
- Quadros Kanban
- Listas, cards, labels, membros

Todas têm:
- `tenant_id` e `client_id` para multi-tenancy
- RLS habilitado com políticas públicas temporárias
- Triggers de `updated_at` automáticos

---

## 🔒 Segurança (RLS)

**Estado atual:** Políticas públicas (`USING (true)`)
- ✅ **Vantagem:** Funciona imediatamente sem login
- ⚠️ **Desvantagem:** Qualquer pessoa pode acessar os dados

**Para produção:** 
- Implementar Supabase Auth
- Adicionar coluna `user_id`
- Atualizar políticas: `USING (auth.uid() = user_id)`

Veja documentação nos arquivos `attached_assets/WORKSPACE_RLS_DOCUMENTATION_*.md`

---

## ✅ Como Saber Se Deu Certo

**Logs do script:**
```
✅ workspace_pages criada
✅ workspace_databases criada  
✅ workspace_boards criada
✅ Schema cache recarregado
🎉 SETUP COMPLETO!
```

**Logs do servidor:**
```
✅ Workspace carregado do Supabase: {pages: 0, boards: 0, databases: 0}
```

**Browser console:**
```
✅ Workspace salvo diretamente no Supabase
```

**Screenshot:**
- Aba "Workspace" funcionando
- Pode criar páginas, databases, boards
- Salvam permanentemente (não localStorage)

---

## 📚 Documentação Adicional

Arquivos em `attached_assets/`:
- `DIAGNOSTICO_TABELAS_SUPABASE_*.md` - Explicação completa do problema
- `REPLIT_SUPABASE_TROUBLESHOOTING_*.md` - Troubleshooting detalhado
- `README_WORKSPACE_SUPABASE_*.md` - Visão geral dos guias
- `WORKSPACE_RLS_DOCUMENTATION_*.md` - Explicação sobre segurança

---

**Última atualização:** 2025-10-06
**Status:** ✅ Testado e funcionando
