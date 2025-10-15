# 📖 Referência Rápida - Pluggy Banking Integration

## 🚀 Início Rápido

### Conectar Primeiro Banco:
1. Acesse a aplicação
2. Clique em "Conectar Novo Banco"
3. Escolha o banco
4. Digite seu CPF
5. Escaneie QR Code
6. ✅ Pronto! Dashboard mostra os dados

---

## 🔧 Comandos Úteis

### Desenvolvimento:
```bash
npm run dev          # Iniciar servidor de desenvolvimento
npm run build        # Build para produção
npm run start        # Rodar em produção
npm run check        # Verificar tipos TypeScript
npm run db:push      # Sincronizar schema do banco
```

### Debug:
```bash
# Testar credenciais Pluggy
curl http://localhost:5000/api/pluggy/test-credentials

# Listar items do banco
curl http://localhost:5000/api/items

# Listar items com dados do Pluggy
curl http://localhost:5000/api/pluggy/all-items

# Sincronizar items
curl -X POST http://localhost:5000/api/sync-items

# Importar item manualmente
curl -X POST http://localhost:5000/api/pluggy/import-item \
  -H "Content-Type: application/json" \
  -d '{"itemId": "SEU_ITEM_ID"}'
```

### Banco de Dados:
```sql
-- Ver items conectados
SELECT * FROM pluggy_items;

-- Ver transações em cache
SELECT * FROM cached_transactions;

-- Ver faturas em cache
SELECT * FROM cached_invoices;

-- Limpar items (use com cuidado!)
DELETE FROM pluggy_items;
```

---

## 📂 Estrutura do Projeto

```
.
├── client/                    # Frontend React
│   └── src/
│       ├── components/       # Componentes UI
│       │   ├── CustomPluggyConnect.tsx  ⚠️ CRÍTICO
│       │   └── PluggyModal.tsx          ⚠️ CRÍTICO
│       └── pages/
│           └── Dashboard.tsx
├── server/                   # Backend Express
│   ├── index.ts             # Servidor principal
│   ├── routes.ts            ⚠️ CRÍTICO (endpoints)
│   ├── billing-service.ts   # Cálculos financeiros
│   └── db.ts                # Conexão PostgreSQL
├── shared/                   # Código compartilhado
│   └── db-schema.ts         # Schema Drizzle ORM
├── PROBLEMA_PLUGGY_RESOLVIDO.md  ⚠️ LEIA ANTES DE MODIFICAR
├── AVISOS_IMPORTANTES.md         ⚠️ LEIA ANTES DE MODIFICAR
└── SETUP_REPLIT.md              # Setup inicial
```

---

## 🔑 Endpoints Principais

### Frontend → Backend:
- `POST /api/items` - Salvar item no banco ⚠️ CRÍTICO
- `GET /api/items` - Listar items do banco
- `GET /api/pluggy/all-items` - Buscar items com dados do Pluggy
- `POST /api/sync-items` - Sincronizar items
- `POST /api/pluggy/import-item` - Importar item do Pluggy
- `GET /api/pluggy/connect-token` - Gerar token de conexão
- `GET /api/pluggy/test-credentials` - Testar credenciais

### Backend → Pluggy API:
- `POST https://api.pluggy.ai/auth` - Obter API Key
- `POST https://api.pluggy.ai/connect_token` - Gerar connect token
- `GET https://api.pluggy.ai/items/{id}` - Buscar item específico
- `GET https://api.pluggy.ai/accounts?itemId={id}` - Buscar contas
- `GET https://api.pluggy.ai/transactions?accountId={id}` - Buscar transações

---

## ⚠️ Regras Críticas

### 🚨 NUNCA faça isso:

❌ Remover `await fetch('/api/items', ...)` dos handlers Pluggy  
❌ Modificar endpoints sem ler `PROBLEMA_PLUGGY_RESOLVIDO.md`  
❌ Tentar usar `GET /items` da API Pluggy (foi removido)  
❌ Mudar schema do banco sem `npm run db:push`

### ✅ SEMPRE faça isso:

✅ Salvar item no banco após `onSuccess` do Pluggy  
✅ Verificar logs para confirmar salvamento  
✅ Testar com `SELECT * FROM pluggy_items;`  
✅ Adicionar try/catch em chamadas async

---

## 🐛 Troubleshooting

### Dashboard vazio após conectar banco:

**Sintoma:**
- ✅ Conexão bem-sucedida
- ❌ Dashboard vazio
- ❌ Sem erros visíveis

**Diagnóstico:**
```bash
# 1. Verificar banco
SELECT * FROM pluggy_items;
# Se retornar 0 linhas → item não foi salvo

# 2. Verificar logs do browser
# Deve aparecer: "✅ Item abc12345... salvo no banco"
# Se não aparecer → handler não está salvando
```

**Solução:**
1. Ver `PROBLEMA_PLUGGY_RESOLVIDO.md`
2. Verificar código em `CustomPluggyConnect.tsx`
3. Garantir que `handlePluggySuccess` salva no banco
4. Se necessário, importar manualmente:
   ```bash
   curl -X POST http://localhost:5000/api/pluggy/import-item \
     -H "Content-Type: application/json" \
     -d '{"itemId": "ITEM_ID_AQUI"}'
   ```

### Credenciais inválidas:

**Sintoma:**
- ❌ Erro 500 ao conectar
- ❌ "Credenciais não configuradas"

**Solução:**
```bash
# 1. Verificar secrets
curl http://localhost:5000/api/pluggy/test-credentials

# 2. Se falhar, revisar secrets no Replit:
# Tools → Secrets
# - PLUGGY_CLIENT_ID
# - PLUGGY_CLIENT_SECRET

# 3. Reiniciar servidor
pkill -f "npm run dev" && npm run dev
```

### API Pluggy retorna 401:

**Causa:** Endpoint `GET /items` foi removido pelo Pluggy

**Solução:** Sistema já usa banco local, não afeta funcionamento

---

## 📝 Fluxo de Dados

```
1. Usuário conecta banco
   ↓
2. Widget Pluggy (react-pluggy-connect)
   ↓
3. onSuccess → itemData
   ↓
4. ⚠️ CRÍTICO: POST /api/items (salvar)
   ↓
5. PostgreSQL (pluggy_items)
   ↓
6. GET /api/pluggy/all-items (buscar)
   ↓
7. Dashboard exibe dados
```

---

## 🔐 Variáveis de Ambiente

### Obrigatórias:
```bash
PLUGGY_CLIENT_ID=seu_client_id
PLUGGY_CLIENT_SECRET=seu_client_secret
DATABASE_URL=postgresql://...
```

### Automáticas (Replit):
```bash
PORT=5000
NODE_ENV=development|production
REPL_ID=...
```

---

## 📚 Documentação Completa

1. **`PROBLEMA_PLUGGY_RESOLVIDO.md`** ⚠️ LEIA PRIMEIRO  
   → Problema crítico + solução detalhada

2. **`AVISOS_IMPORTANTES.md`** ⚠️ LEIA ANTES DE MODIFICAR  
   → Código crítico marcado + checklist

3. **`SETUP_REPLIT.md`**  
   → Guia de setup inicial (< 3 minutos)

4. **`replit.md`**  
   → Arquitetura + histórico completo

5. **`COMO_USAR_COLETA_COMPLETA.md`**  
   → Sistema de coleta de transações

---

## 🚢 Deploy (Publicação)

### Configuração já está pronta:
- **Tipo:** Autoscale (stateless)
- **Build:** `npm run build`
- **Run:** `npm run start`

### Para publicar:
1. Clique em **Deploy/Publish** no Replit
2. Aguarde build e deploy
3. ✅ App estará no ar!

---

## 📞 Precisa de Ajuda?

### Problema conhecido?
→ Ver `PROBLEMA_PLUGGY_RESOLVIDO.md`

### Erro novo?
1. Verificar logs do servidor
2. Verificar logs do browser (F12)
3. Testar endpoints manualmente (curl)
4. Verificar banco de dados (SQL)

### Restaurar estado funcional:
```bash
# Limpar e reiniciar
npm install
npm run db:push
npm run dev
```

---

**Última atualização:** 09 de Outubro de 2025  
**Versão:** 1.0.0  
**Status:** ✅ Funcionando
