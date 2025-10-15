# Troubleshooting: workspace_pages Funciona mas workspace_databases e workspace_boards Não

## 🔍 Diagnóstico do Problema

### Situação Atual
- ✅ **workspace_pages**: Conecta e funciona perfeitamente
- ❌ **workspace_databases**: Não funciona
- ❌ **workspace_boards**: Não funciona

### Erro Identificado nos Logs
```
❌ Erro ao carregar boards: code 'PGRST205'
❌ Erro ao carregar databases: code 'PGRST205'
message: "Could not find the table in the schema cache"
```

## 🎯 Causa Raiz

O erro `PGRST205` significa que o **PostgREST (API do Supabase) não consegue encontrar as tabelas no cache de schema**. Isso acontece quando:

1. **As tabelas NÃO existem** no banco de dados Supabase
2. **As tabelas existem MAS** o cache não foi recarregado após criação
3. **As tabelas têm nomes diferentes** do esperado pelo código

## ✅ Solução Passo a Passo

### Passo 1: Verificar se as Tabelas Existem

#### 1.1. Acessar o Supabase
1. Acesse: https://supabase.com/dashboard
2. Entre no seu projeto
3. Vá em **SQL Editor** (ícone </> na barra lateral)

#### 1.2. Execute este SQL para verificar:
```sql
-- Verificar quais tabelas workspace existem
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_name LIKE 'workspace%'
ORDER BY table_name;
```

**Resultado Esperado:**
```
table_name
-----------------------
workspace_boards
workspace_databases
workspace_pages
```

**Se faltar alguma tabela**, continue para o Passo 2.

---

### Passo 2: Criar as Tabelas Faltantes

#### 2.1. SQL Completo para Criar TODAS as Tabelas Workspace

Execute este SQL no **SQL Editor** do Supabase:

```sql
-- =====================================================
-- CRIAR TABELA: workspace_pages
-- =====================================================
CREATE TABLE IF NOT EXISTS public.workspace_pages (
    id TEXT PRIMARY KEY,
    tenant_id TEXT NOT NULL,
    client_id TEXT NOT NULL,
    title TEXT NOT NULL,
    content TEXT,
    icon TEXT,
    parent_id TEXT,
    type TEXT NOT NULL DEFAULT 'page',
    cover TEXT,
    font_style TEXT,
    favorited BOOLEAN DEFAULT false,
    locked BOOLEAN DEFAULT false,
    full_width BOOLEAN DEFAULT false,
    small_text BOOLEAN DEFAULT false,
    databases JSONB DEFAULT '[]'::jsonb,
    blocks JSONB DEFAULT '[]'::jsonb,
    properties JSONB DEFAULT '{}'::jsonb,
    created_at BIGINT NOT NULL DEFAULT (EXTRACT(epoch FROM now()) * 1000),
    updated_at BIGINT NOT NULL DEFAULT (EXTRACT(epoch FROM now()) * 1000)
);

-- =====================================================
-- CRIAR TABELA: workspace_databases
-- =====================================================
CREATE TABLE IF NOT EXISTS public.workspace_databases (
    id TEXT PRIMARY KEY,
    tenant_id TEXT NOT NULL,
    client_id TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    icon TEXT,
    cover TEXT,
    view_type TEXT NOT NULL,
    page_id TEXT,
    current_view_id TEXT,
    chart_type TEXT,
    chart_x_axis TEXT,
    chart_y_axis TEXT,
    favorited BOOLEAN DEFAULT false,
    locked BOOLEAN DEFAULT false,
    columns JSONB NOT NULL DEFAULT '[]'::jsonb,
    rows JSONB NOT NULL DEFAULT '[]'::jsonb,
    views JSONB NOT NULL DEFAULT '[]'::jsonb,
    created_at BIGINT NOT NULL DEFAULT (EXTRACT(epoch FROM now()) * 1000),
    updated_at BIGINT NOT NULL DEFAULT (EXTRACT(epoch FROM now()) * 1000)
);

-- =====================================================
-- CRIAR TABELA: workspace_boards
-- =====================================================
CREATE TABLE IF NOT EXISTS public.workspace_boards (
    id TEXT PRIMARY KEY,
    tenant_id TEXT NOT NULL,
    client_id TEXT NOT NULL,
    title TEXT NOT NULL,
    icon TEXT DEFAULT '📋',
    color TEXT,
    cover TEXT,
    favorited BOOLEAN DEFAULT false,
    lists JSONB NOT NULL DEFAULT '[]'::jsonb,
    cards JSONB NOT NULL DEFAULT '[]'::jsonb,
    labels JSONB NOT NULL DEFAULT '[]'::jsonb,
    members JSONB NOT NULL DEFAULT '[]'::jsonb,
    settings JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at BIGINT NOT NULL DEFAULT (EXTRACT(epoch FROM now()) * 1000),
    updated_at BIGINT NOT NULL DEFAULT (EXTRACT(epoch FROM now()) * 1000)
);

-- =====================================================
-- HABILITAR RLS (Row Level Security)
-- =====================================================
ALTER TABLE public.workspace_pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.workspace_databases ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.workspace_boards ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- CRIAR POLÍTICAS PÚBLICAS (workspace_pages)
-- =====================================================
DROP POLICY IF EXISTS "Public can view workspace_pages" ON public.workspace_pages;
DROP POLICY IF EXISTS "Public can create workspace_pages" ON public.workspace_pages;
DROP POLICY IF EXISTS "Public can update workspace_pages" ON public.workspace_pages;
DROP POLICY IF EXISTS "Public can delete workspace_pages" ON public.workspace_pages;

CREATE POLICY "Public can view workspace_pages" 
ON public.workspace_pages
FOR SELECT 
USING (true);

CREATE POLICY "Public can create workspace_pages" 
ON public.workspace_pages
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Public can update workspace_pages" 
ON public.workspace_pages
FOR UPDATE 
USING (true);

CREATE POLICY "Public can delete workspace_pages" 
ON public.workspace_pages
FOR DELETE 
USING (true);

-- =====================================================
-- CRIAR POLÍTICAS PÚBLICAS (workspace_databases)
-- =====================================================
DROP POLICY IF EXISTS "Public can view workspace_databases" ON public.workspace_databases;
DROP POLICY IF EXISTS "Public can create workspace_databases" ON public.workspace_databases;
DROP POLICY IF EXISTS "Public can update workspace_databases" ON public.workspace_databases;
DROP POLICY IF EXISTS "Public can delete workspace_databases" ON public.workspace_databases;

CREATE POLICY "Public can view workspace_databases" 
ON public.workspace_databases
FOR SELECT 
USING (true);

CREATE POLICY "Public can create workspace_databases" 
ON public.workspace_databases
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Public can update workspace_databases" 
ON public.workspace_databases
FOR UPDATE 
USING (true);

CREATE POLICY "Public can delete workspace_databases" 
ON public.workspace_databases
FOR DELETE 
USING (true);

-- =====================================================
-- CRIAR POLÍTICAS PÚBLICAS (workspace_boards)
-- =====================================================
DROP POLICY IF EXISTS "Public can view workspace_boards" ON public.workspace_boards;
DROP POLICY IF EXISTS "Public can create workspace_boards" ON public.workspace_boards;
DROP POLICY IF EXISTS "Public can update workspace_boards" ON public.workspace_boards;
DROP POLICY IF EXISTS "Public can delete workspace_boards" ON public.workspace_boards;

CREATE POLICY "Public can view workspace_boards" 
ON public.workspace_boards
FOR SELECT 
USING (true);

CREATE POLICY "Public can create workspace_boards" 
ON public.workspace_boards
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Public can update workspace_boards" 
ON public.workspace_boards
FOR UPDATE 
USING (true);

CREATE POLICY "Public can delete workspace_boards" 
ON public.workspace_boards
FOR DELETE 
USING (true);

-- =====================================================
-- CRIAR TRIGGERS PARA updated_at (workspace_pages)
-- =====================================================
CREATE OR REPLACE FUNCTION public.update_workspace_pages_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = EXTRACT(epoch FROM now()) * 1000;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

DROP TRIGGER IF EXISTS update_workspace_pages_updated_at ON public.workspace_pages;

CREATE TRIGGER update_workspace_pages_updated_at
    BEFORE UPDATE ON public.workspace_pages
    FOR EACH ROW
    EXECUTE FUNCTION public.update_workspace_pages_updated_at();

-- =====================================================
-- CRIAR TRIGGERS PARA updated_at (workspace_databases)
-- =====================================================
CREATE OR REPLACE FUNCTION public.update_workspace_databases_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = EXTRACT(epoch FROM now()) * 1000;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

DROP TRIGGER IF EXISTS update_workspace_databases_updated_at ON public.workspace_databases;

CREATE TRIGGER update_workspace_databases_updated_at
    BEFORE UPDATE ON public.workspace_databases
    FOR EACH ROW
    EXECUTE FUNCTION public.update_workspace_databases_updated_at();

-- =====================================================
-- CRIAR TRIGGERS PARA updated_at (workspace_boards)
-- =====================================================
CREATE OR REPLACE FUNCTION public.update_workspace_boards_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = EXTRACT(epoch FROM now()) * 1000;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

DROP TRIGGER IF EXISTS update_workspace_boards_updated_at ON public.workspace_boards;

CREATE TRIGGER update_workspace_boards_updated_at
    BEFORE UPDATE ON public.workspace_boards
    FOR EACH ROW
    EXECUTE FUNCTION public.update_workspace_boards_updated_at();
```

---

### Passo 3: CRÍTICO - Recarregar o Schema Cache

Depois de criar as tabelas, **SEMPRE** execute este comando:

```sql
-- RECARREGAR O CACHE DO POSTGREST (API do Supabase)
NOTIFY pgrst, 'reload schema';
```

⚠️ **IMPORTANTE**: Sem este comando, o PostgREST não vai encontrar as novas tabelas!

---

### Passo 4: Verificar as Políticas RLS

Confirme que as políticas foram criadas corretamente:

```sql
-- Ver políticas de todas as tabelas workspace
SELECT 
    schemaname,
    tablename,
    policyname,
    permissive,
    roles,
    cmd,
    qual::text as using_expression,
    with_check::text as with_check_expression
FROM pg_policies 
WHERE schemaname = 'public' 
AND tablename LIKE 'workspace%'
ORDER BY tablename, cmd;
```

**Resultado Esperado para CADA tabela:**
```
tablename            | policyname                      | cmd    | using_expression
---------------------+---------------------------------+--------+------------------
workspace_boards     | Public can view...              | SELECT | true
workspace_boards     | Public can create...            | INSERT | <null>
workspace_boards     | Public can update...            | UPDATE | true
workspace_boards     | Public can delete...            | DELETE | true
workspace_databases  | Public can view...              | SELECT | true
workspace_databases  | Public can create...            | INSERT | <null>
workspace_databases  | Public can update...            | UPDATE | true
workspace_databases  | Public can delete...            | DELETE | true
workspace_pages      | Public can view...              | SELECT | true
workspace_pages      | Public can create...            | INSERT | <null>
workspace_pages      | Public can update...            | UPDATE | true
workspace_pages      | Public can delete...            | DELETE | true
```

---

### Passo 5: Configurar Secrets no Replit

#### 5.1. Obter Credenciais do Supabase

1. Acesse: https://supabase.com/dashboard
2. Entre no seu projeto
3. Vá em **Settings** → **API**
4. Copie:
   - **Project URL**: `https://seu-projeto.supabase.co`
   - **anon/public key**: `eyJ...` (chave longa)

#### 5.2. Configurar no Replit

1. No Replit, clique no ícone de **cadeado** (🔒) na barra lateral
2. Adicione estas secrets:

```
REACT_APP_SUPABASE_URL
https://seu-projeto.supabase.co

REACT_APP_SUPABASE_ANON_KEY
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

DATABASE_URL
postgresql://postgres:[sua-senha]@db.seu-projeto.supabase.co:5432/postgres

DATABASE_DIRECT_URL
postgresql://postgres:[sua-senha]@db.seu-projeto.supabase.co:5432/postgres
```

**Como obter a senha do banco:**
- Vá em **Settings** → **Database** no Supabase
- Clique em **Reset database password** se necessário
- Copie a senha e use na connection string

---

## 🧪 Como Testar se Está Funcionando

### Teste 1: Verificar Conexão do Replit com Supabase

No **console** do Replit, execute:

```javascript
// Teste rápido de conexão
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.REACT_APP_SUPABASE_URL,
  process.env.REACT_APP_SUPABASE_ANON_KEY
);

// Testar workspace_pages
supabase.from('workspace_pages').select('*').limit(1)
  .then(r => console.log('✅ workspace_pages:', r.data))
  .catch(e => console.log('❌ workspace_pages:', e.message));

// Testar workspace_databases
supabase.from('workspace_databases').select('*').limit(1)
  .then(r => console.log('✅ workspace_databases:', r.data))
  .catch(e => console.log('❌ workspace_databases:', e.message));

// Testar workspace_boards
supabase.from('workspace_boards').select('*').limit(1)
  .then(r => console.log('✅ workspace_boards:', r.data))
  .catch(e => console.log('❌ workspace_boards:', e.message));
```

**Resultado Esperado:**
```
✅ workspace_pages: []
✅ workspace_databases: []
✅ workspace_boards: []
```

---

### Teste 2: Inserir Dados de Teste

No **SQL Editor** do Supabase:

```sql
-- Inserir página de teste
INSERT INTO public.workspace_pages (
    id, tenant_id, client_id, title, type
) VALUES (
    'test-page-1', 'tenant-test', 'client-test', 'Página de Teste', 'page'
);

-- Inserir database de teste
INSERT INTO public.workspace_databases (
    id, tenant_id, client_id, title, view_type
) VALUES (
    'test-db-1', 'tenant-test', 'client-test', 'Database de Teste', 'table'
);

-- Inserir board de teste
INSERT INTO public.workspace_boards (
    id, tenant_id, client_id, title
) VALUES (
    'test-board-1', 'tenant-test', 'client-test', 'Board de Teste'
);

-- Verificar inserção
SELECT 'pages' as tipo, COUNT(*) as total FROM workspace_pages
UNION ALL
SELECT 'databases', COUNT(*) FROM workspace_databases
UNION ALL
SELECT 'boards', COUNT(*) FROM workspace_boards;
```

**Resultado Esperado:**
```
tipo       | total
-----------+-------
pages      | 1
databases  | 1
boards     | 1
```

---

## 🔧 Troubleshooting Avançado

### Problema 1: Ainda Aparece PGRST205

**Solução:**
1. Execute `NOTIFY pgrst, 'reload schema';` novamente
2. Aguarde 10 segundos
3. Reinicie o servidor Replit (Stop → Run)

### Problema 2: Erro "relation does not exist"

**Significa:** Tabela não foi criada corretamente

**Solução:**
```sql
-- Verificar se a tabela existe
SELECT EXISTS (
   SELECT FROM information_schema.tables 
   WHERE table_schema = 'public'
   AND table_name = 'workspace_databases'
);

-- Se retornar false, execute o CREATE TABLE novamente
```

### Problema 3: Erro "permission denied"

**Significa:** Políticas RLS bloqueando acesso

**Solução:**
```sql
-- Verificar se RLS está habilitado
SELECT tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public' 
AND tablename LIKE 'workspace%';

-- Verificar políticas
SELECT * FROM pg_policies 
WHERE schemaname = 'public' 
AND tablename LIKE 'workspace%';

-- Recriar políticas públicas se necessário
-- (use o SQL do Passo 2)
```

### Problema 4: Dados Salvos mas Não Aparecem

**Solução:**
```sql
-- Ver todos os dados
SELECT 'pages' as tipo, id, title FROM workspace_pages
UNION ALL
SELECT 'databases', id, title FROM workspace_databases
UNION ALL
SELECT 'boards', id, title FROM workspace_boards;

-- Se aparecer aqui mas não no app, o problema é no frontend
-- Verifique os filtros de tenant_id e client_id
```

---

## 📋 Checklist Final

Antes de testar no Replit, confirme:

- [ ] ✅ Tabelas criadas no Supabase (workspace_pages, workspace_databases, workspace_boards)
- [ ] ✅ RLS habilitado em todas as tabelas
- [ ] ✅ Políticas públicas criadas (SELECT, INSERT, UPDATE, DELETE)
- [ ] ✅ Triggers de updated_at criados
- [ ] ✅ Schema cache recarregado (`NOTIFY pgrst, 'reload schema'`)
- [ ] ✅ Secrets configuradas no Replit (REACT_APP_SUPABASE_URL e ANON_KEY)
- [ ] ✅ Teste de conexão executado com sucesso
- [ ] ✅ Dados de teste inseridos e recuperados

---

## 🎯 Por Que workspace_pages Funcionava e as Outras Não?

**Resposta:** Provavelmente porque:

1. **Você criou workspace_pages primeiro** manualmente no Supabase
2. **Esqueceu de criar** workspace_databases e workspace_boards
3. **Ou criou mas esqueceu** de executar `NOTIFY pgrst, 'reload schema'`

**Agora com este guia**, você:
- ✅ Cria TODAS as tabelas de uma vez
- ✅ Garante que as políticas RLS são idênticas
- ✅ Recarrega o schema cache
- ✅ Testa tudo sistematicamente

---

## 📚 Referências Úteis

- **Documentação Supabase RLS**: https://supabase.com/docs/guides/auth/row-level-security
- **PostgREST Schema Cache**: https://postgrest.org/en/stable/references/schema_cache.html
- **Documento RLS deste projeto**: `WORKSPACE_RLS_DOCUMENTATION.md`

---

## ⚠️ Nota de Segurança

As políticas atuais (`USING (true)`) são **públicas e sem autenticação**.

**Para produção**, você DEVE:
1. Implementar sistema de login (Supabase Auth)
2. Adicionar coluna `user_id` nas tabelas
3. Atualizar políticas para `USING (auth.uid() = user_id)`

Veja detalhes em: `WORKSPACE_RLS_DOCUMENTATION.md` → Seção "Próximos Passos Recomendados"
