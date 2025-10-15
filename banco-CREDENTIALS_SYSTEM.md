# Sistema de Credenciais Seguras - ExecutiveAI Pro

## Visão Geral

O sistema agora armazena credenciais (Pluggy, Supabase, N8N) no banco de dados PostgreSQL de forma **criptografada** usando AES-256-GCM.

## Segurança Implementada

### 1. Criptografia de Dados
- **Algoritmo**: AES-256-GCM (autenticado)
- **Chave**: Derivada de `CREDENTIALS_ENCRYPTION_KEY_BASE64` (Secret do Replit)
- **Armazenamento**: Ciphertext no PostgreSQL (não texto puro)

### 2. Autenticação JWT
- **Todos os endpoints de configuração exigem token JWT**:
  - `POST /api/config/pluggy` 
  - `POST /api/config/supabase`
  - `POST /api/config/n8n`

### 3. Endpoints Protegidos

```typescript
// Exemplo: Salvar credenciais do Pluggy (requer JWT)
POST /api/config/pluggy
Headers: {
  "Authorization": "Bearer <JWT_TOKEN>",
  "Content-Type": "application/json"
}
Body: {
  "clientId": "seu_client_id",
  "clientSecret": "seu_client_secret"
}
```

## Como Funciona

### Fluxo de Salvamento
1. Cliente envia credenciais via POST com token JWT
2. Servidor valida o token JWT
3. Servidor criptografa as credenciais com AES-256-GCM
4. Servidor salva ciphertext no PostgreSQL
5. Retorna sucesso ao cliente

### Fluxo de Uso
1. Sistema busca credenciais do banco (criptografadas)
2. Sistema descriptografa as credenciais em memória
3. Sistema usa credenciais para autenticar com APIs (Pluggy, Supabase, N8N)
4. **Fallback**: Se não houver credenciais no banco, usa Replit Secrets

## Hierarquia de Credenciais

```
1. Banco de Dados PostgreSQL (criptografado) ← PREFERIDO
   ↓
2. Replit Secrets (ambiente)                  ← FALLBACK
   ↓
3. Headers HTTP (desenvolvimento apenas)      ← ÚLTIMO RECURSO
```

## Como Obter Token JWT

### Opção 1: Via Sistema de Login (Recomendado)
- Faça login na aplicação principal
- O token JWT será fornecido automaticamente
- Use o token nas requisições à API

### Opção 2: Gerar Manualmente (Desenvolvimento)

```javascript
const jwt = require('jsonwebtoken');

const token = jwt.sign(
  {
    userId: 'admin',
    email: 'admin@example.com',
    clientId: '1',
    tenantId: 'tenant_a'
  },
  process.env.JWT_SECRET || 'demo-secret-key-for-development-only',
  { expiresIn: '7d' }
);

console.log('Token JWT:', token);
```

### Opção 3: Usar Frontend da Aplicação
- Acesse `/faturamento/settings` (após implementar login)
- O frontend enviará automaticamente o token JWT
- As credenciais serão salvas de forma segura

## Estrutura do Banco de Dados

```sql
-- Tabela pluggy_config (credenciais criptografadas)
CREATE TABLE pluggy_config (
  id SERIAL PRIMARY KEY,
  client_id TEXT NOT NULL,      -- Criptografado (AES-256-GCM)
  client_secret TEXT NOT NULL,  -- Criptografado (AES-256-GCM)
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Tabela supabase_config (credenciais criptografadas)
CREATE TABLE supabase_config (
  id SERIAL PRIMARY KEY,
  supabase_url TEXT NOT NULL,      -- Criptografado
  supabase_anon_key TEXT NOT NULL, -- Criptografado
  supabase_bucket TEXT DEFAULT 'receipts',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Tabela n8n_config (webhook URL criptografada)
CREATE TABLE n8n_config (
  id SERIAL PRIMARY KEY,
  webhook_url TEXT NOT NULL,    -- Criptografado
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

## Verificação de Segurança

### ✅ Implementado
- [x] Criptografia AES-256-GCM para todas as credenciais
- [x] Autenticação JWT em todos os endpoints de configuração
- [x] Descriptografia apenas em memória (nunca em logs)
- [x] Fallback seguro para Replit Secrets
- [x] Validação de entrada nos endpoints

### 🔒 Boas Práticas
- Nunca expor credenciais em logs
- Nunca retornar credenciais descriptografadas via API
- Rodar validação periódica de segurança
- Rotacionar chaves de criptografia regularmente

## Exemplo de Teste

```bash
# 1. Gerar token JWT (use o código JavaScript acima)
TOKEN="seu_token_jwt_aqui"

# 2. Salvar credenciais do Pluggy
curl -X POST http://localhost:3001/api/config/pluggy \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "clientId": "seu_client_id_real",
    "clientSecret": "seu_client_secret_real"
  }'

# 3. Verificar se foi salvo (criptografado)
psql $DATABASE_URL -c "SELECT id, LEFT(client_id, 50) as encrypted_id FROM pluggy_config;"

# 4. Testar autenticação do Pluggy
curl -X GET http://localhost:3001/api/pluggy/connect-token
# Deve autenticar com credenciais do banco (criptografadas)
```

## Próximos Passos

1. **Implementar Login na Interface**:
   - Criar página de login em `/faturamento/login`
   - Armazenar token JWT no localStorage
   - Enviar token em todas as requisições

2. **Adicionar Gestão de Tokens**:
   - Renovação automática de tokens expirados
   - Logout e revogação de tokens

3. **Melhorar Segurança**:
   - Adicionar rate limiting nos endpoints
   - Implementar audit log de alterações de credenciais
   - Adicionar 2FA para operações críticas

## Notas Importantes

- **NUNCA** comitar a chave `CREDENTIALS_ENCRYPTION_KEY_BASE64` no código
- **SEMPRE** usar HTTPS em produção
- **NUNCA** expor tokens JWT em URLs (apenas em headers)
- **SEMPRE** validar e sanitizar inputs
