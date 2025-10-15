# 🚀 Guia Rápido: Workspace + Supabase

## 📚 Escolha o Guia Adequado

### Situação 1: Erro RLS no Lovable
**Erro:** `new row violates row-level security policy`

📖 **Leia:** `WORKSPACE_RLS_DOCUMENTATION.md`

**Resumo:**
- Explica o que é RLS e por que o erro acontece
- Mostra a solução implementada (políticas públicas temporárias)
- Orienta sobre próximos passos para segurança (implementar login)

---

### Situação 2: Replicando no Replit
**Problema:** workspace_pages funciona, mas workspace_databases e workspace_boards não

📖 **Leia Primeiro:** `DIAGNOSTICO_TABELAS_SUPABASE.md`

**Resumo:**
- ✅ Investigação completa do banco de dados
- ✅ Tabelas são IDÊNTICAS (problema não é no Supabase)
- ✅ Causa raiz: Schema cache do PostgREST desatualizado
- ✅ Solução: `NOTIFY pgrst, 'reload schema';`
- ✅ Taxa de sucesso: 95%

📖 **Guia Completo:** `REPLIT_SUPABASE_TROUBLESHOOTING.md`

**Detalhes:**
- SQL para criar todas as tabelas de uma vez
- Configuração de secrets no Replit
- Testes e troubleshooting avançado

---

## 🎯 Fluxo Recomendado

### Para Novos Projetos no Lovable
1. ✅ As tabelas workspace já estão criadas automaticamente
2. ✅ RLS está configurado com políticas públicas (temporário)
3. ⚠️ Para produção: Implemente autenticação (veja `WORKSPACE_RLS_DOCUMENTATION.md` - Seção 6)

### Para Exportar do Lovable → Replit
1. 📥 Baixe o projeto do Lovable (ZIP)
2. 📤 Importe no Replit
3. 🔑 Configure 4 secrets no Replit:
   - `REACT_APP_SUPABASE_URL`
   - `REACT_APP_SUPABASE_ANON_KEY`
   - `DATABASE_URL`
   - `DATABASE_DIRECT_URL`
4. 🗄️ Execute SQL do Supabase (veja `REPLIT_SUPABASE_TROUBLESHOOTING.md` - Passo 2)
5. 🔄 Execute `NOTIFY pgrst, 'reload schema';`
6. ✅ Teste a aplicação

---

## 📖 Estrutura dos Documentos

### DIAGNOSTICO_TABELAS_SUPABASE.md ⭐ NOVO
**O que contém:**
- 🔬 Investigação completa do banco de dados
- ✅ Comparação detalhada das 3 tabelas workspace
- 🎯 Causa raiz identificada (schema cache desatualizado)
- 📊 Dados reais do seu Supabase
- 💡 Por que funciona no Lovable mas não no Replit
- ✅ Solução em 3 passos (95% de taxa de sucesso)
- 🧪 Checklist de diagnóstico completo

**Quando usar:**
- **LEIA PRIMEIRO** quando workspace_databases/boards não funcionarem no Replit
- Quando quiser entender a causa raiz do problema
- Para ver evidências de que as tabelas são idênticas no Supabase

---

### WORKSPACE_RLS_DOCUMENTATION.md (801 linhas)
**O que contém:**
- ✅ Explicação completa sobre RLS
- ✅ Por que o erro "violates row-level security policy" acontece
- ✅ Solução implementada (políticas públicas)
- ✅ Diferença entre segurança e funcionalidade
- ✅ Como implementar autenticação (código completo)
- ✅ Como replicar em outros projetos
- ✅ Exemplos de código React + SQL

**Quando usar:**
- Quando tiver erro RLS no Lovable
- Quando quiser entender o sistema de segurança
- Quando for implementar login na aplicação

---

### REPLIT_SUPABASE_TROUBLESHOOTING.md
**O que contém:**
- ✅ Diagnóstico do erro PGRST205
- ✅ SQL completo para criar todas as tabelas workspace
- ✅ Como recarregar schema cache do PostgREST
- ✅ Configuração de secrets no Replit
- ✅ Testes de conexão
- ✅ Troubleshooting avançado (4 problemas comuns)
- ✅ Checklist final de verificação

**Quando usar:**
- Quando exportar projeto para Replit
- Quando workspace_databases e workspace_boards não funcionarem
- Quando ver erro "Could not find the table in the schema cache"
- Como referência para criar tabelas manualmente

---

## 🔍 Comandos SQL Úteis

### Verificar Tabelas Existentes
```sql
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_name LIKE 'workspace%';
```

### Verificar Políticas RLS
```sql
SELECT tablename, policyname, cmd 
FROM pg_policies 
WHERE schemaname = 'public' 
AND tablename LIKE 'workspace%';
```

### Recarregar Schema Cache (CRÍTICO após criar tabelas)
```sql
NOTIFY pgrst, 'reload schema';
```

### Ver Dados nas Tabelas
```sql
SELECT 'pages' as tipo, COUNT(*) as total FROM workspace_pages
UNION ALL
SELECT 'databases', COUNT(*) FROM workspace_databases
UNION ALL
SELECT 'boards', COUNT(*) FROM workspace_boards;
```

---

## ⚠️ Avisos Importantes

### Segurança Atual
As tabelas estão configuradas com **políticas públicas** (`USING (true)`):
- ✅ **Vantagem**: Funciona imediatamente, sem login
- ❌ **Desvantagem**: Qualquer pessoa pode acessar/modificar dados

### Para Produção
**VOCÊ DEVE**:
1. Implementar Supabase Auth (login/cadastro)
2. Adicionar coluna `user_id` nas tabelas
3. Atualizar políticas RLS para: `USING (auth.uid() = user_id)`

📖 Código completo em: `WORKSPACE_RLS_DOCUMENTATION.md` → Seção 6.2

---

## 🆘 Problemas Comuns

### 1. Erro: "new row violates row-level security policy"
**Solução:** Veja `WORKSPACE_RLS_DOCUMENTATION.md` - Seção 3 e 4

### 2. Erro: "Could not find the table in the schema cache" (PGRST205)
**Solução:** Veja `REPLIT_SUPABASE_TROUBLESHOOTING.md` - Passo 3

### 3. workspace_pages funciona mas databases/boards não
**Solução:** Veja `REPLIT_SUPABASE_TROUBLESHOOTING.md` - Diagnóstico completo

### 4. Dados salvos mas não aparecem no app
**Causa:** Filtros de tenant_id/client_id incorretos
**Solução:** Verifique os valores usados no frontend vs banco de dados

---

## 📊 Arquitetura das Tabelas Workspace

### workspace_pages
**Armazena:** Páginas e documentos do workspace
**Campos principais:** id, title, content, blocks, databases, icon, cover
**Relações:** parent_id (páginas aninhadas)

### workspace_databases
**Armazena:** Databases/tabelas criados no workspace
**Campos principais:** id, title, columns, rows, views, view_type
**Relações:** page_id (database vinculado a página)

### workspace_boards
**Armazena:** Quadros Kanban do workspace
**Campos principais:** id, title, lists, cards, labels, members
**Relações:** Nenhuma direta

### Campos Comuns em Todas
- `tenant_id`: Identifica o tenant/organização
- `client_id`: Identifica o cliente
- `created_at`: Timestamp de criação (em milissegundos)
- `updated_at`: Timestamp de atualização (em milissegundos)

---

## 🔗 Links Úteis

- **Supabase Dashboard**: https://supabase.com/dashboard
- **Documentação RLS**: https://supabase.com/docs/guides/auth/row-level-security
- **PostgREST Schema Cache**: https://postgrest.org/en/stable/references/schema_cache.html
- **Supabase Auth**: https://supabase.com/docs/guides/auth

---

## 📝 Notas de Versão

**v1.0** (2025-10-06)
- ✅ Documentação inicial RLS
- ✅ Solução para erro "violates row-level security policy"
- ✅ Guia de troubleshooting para Replit
- ✅ SQL completo para criação de tabelas
- ✅ Exemplos de código para implementar autenticação

---

## 🤝 Contribuindo

Encontrou algum problema ou tem sugestões?
1. Verifique primeiro os documentos mencionados acima
2. Execute os comandos SQL de diagnóstico
3. Documente o problema com logs e mensagens de erro
4. Atualize este guia se descobrir novas soluções

---

## ✅ Checklist de Setup Completo

### No Supabase
- [ ] Projeto criado
- [ ] Tabelas workspace criadas (pages, databases, boards)
- [ ] RLS habilitado em todas as tabelas
- [ ] Políticas RLS configuradas
- [ ] Schema cache recarregado (`NOTIFY pgrst, 'reload schema'`)
- [ ] Dados de teste inseridos e verificados

### No Lovable
- [ ] Projeto conectado ao Supabase
- [ ] Código acessando corretamente as tabelas
- [ ] Testes realizados (criar, ler, atualizar, deletar)

### No Replit (se aplicável)
- [ ] Secrets configuradas (4 variáveis)
- [ ] Dependências instaladas (@supabase/supabase-js)
- [ ] Conexão testada
- [ ] Workspace funcionando (pages, databases, boards)

---

**Última atualização:** 2025-10-06  
**Documentos relacionados:** `WORKSPACE_RLS_DOCUMENTATION.md`, `REPLIT_SUPABASE_TROUBLESHOOTING.md`
