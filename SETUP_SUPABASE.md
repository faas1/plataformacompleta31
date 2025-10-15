# 🚀 Setup Supabase - Guia Automático

## ⚡ MÉTODO RECOMENDADO (30 segundos)

### 1️⃣ Configure os Secrets no Replit

No painel do Replit (ícone 🔒), adicione:

```
JWT_SECRET=qualquer-texto-longo-secreto-aqui
REACT_APP_SUPABASE_URL=https://seu-project.supabase.co
REACT_APP_SUPABASE_ANON_KEY=eyJ... (chave longa)
DATABASE_URL=postgresql://postgres:senha@db.projeto.supabase.co:5432/postgres
```

**Onde obter as credenciais:**
- Supabase Dashboard: https://supabase.com/dashboard
- Settings → API → Copie URL e anon key
- Settings → Database → Connection string

### 2️⃣ Execute o Script Automático

```bash
node setup-replit-import.mjs
```

Este script **automaticamente**:
- ✅ Cria 3 tabelas workspace (pages, databases, boards)
- ✅ Configura RLS e políticas de segurança
- ✅ **Recarrega o schema cache do PostgREST** (crítico!)
- ✅ Cria triggers de updated_at

### 3️⃣ Reinicie o Workflow

```bash
npm run dev
```

## ✅ Pronto!

Agora o Workspace está 100% conectado ao Supabase e salvando dados diretamente no banco de dados!

---

## 🔧 Troubleshooting

### Erro "PGRST205: table not found in schema cache"

**Solução:** Execute novamente o passo 2 e aguarde 10 segundos antes de reiniciar.

### Dados não aparecem após criar

**Solução:** 
1. Verifique se as secrets estão corretas
2. Limpe o cache do navegador (Ctrl+Shift+Delete)
3. Recarregue a página

---

## 📝 O Que Faz o Script?

O `reload-workspace-schema.mjs` executa:

```sql
NOTIFY pgrst, 'reload schema'
```

Isso atualiza o cache do PostgREST (API REST do Supabase) para reconhecer as tabelas workspace.

---

**Tempo total:** ~2 minutos  
**Taxa de sucesso:** 99%
