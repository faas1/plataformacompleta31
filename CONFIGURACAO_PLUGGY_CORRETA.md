# ✅ CONFIGURAÇÃO CORRETA DO PLUGGY

## 🚨 ATENÇÃO - LEIA ANTES DE CONFIGURAR!

### ❌ FORMA ERRADA (NÃO FAÇA ISSO!)
```
❌ NÃO coloque credenciais Pluggy nos Secrets do Replit!
❌ NÃO use PLUGGY_CLIENT_ID nos Secrets
❌ NÃO use PLUGGY_CLIENT_SECRET nos Secrets
```

### ✅ FORMA CORRETA (FAÇA ASSIM!)

1. **Inicie a aplicação:**
   ```bash
   npm run dev
   ```

2. **Acesse a página de Configurações:**
   - URL: `/faturamento` → Clique em **"Configurações"**
   - Ou direto: `http://localhost:5000/faturamento/settings`

3. **Preencha o formulário:**
   - **Client ID**: Seu Client ID do Pluggy
   - **Client Secret**: Seu Client Secret do Pluggy

4. **Salve:**
   - Clique em **"Salvar Credenciais"**
   - ✅ Credenciais serão salvas **criptografadas** no banco PostgreSQL

---

## 🔐 COMO FUNCIONA (Sistema de Segurança)

### Hierarquia de Credenciais:

```
1️⃣ BANCO DE DADOS PostgreSQL (PREFERIDO)
   ↓
   - Credenciais criptografadas com AES-256-GCM
   - Salvas na tabela `pluggy_config`
   - Acesso via interface /faturamento/settings
   
2️⃣ REPLIT SECRETS (FALLBACK)
   ↓
   - Usado APENAS se não houver credenciais no banco
   - Não recomendado para uso principal
```

---

## 📋 PASSO A PASSO VISUAL

### 1. Obter Credenciais Pluggy

1. Acesse: https://dashboard.pluggy.ai/
2. Faça login ou crie conta
3. Vá em: **Settings** → **API Keys**
4. Copie:
   - **Client ID**
   - **Client Secret**

### 2. Configurar na Aplicação

**Tela de Configurações:**

![Configurações Pluggy](./attached_assets/image_1760392692799.png)

1. **Client ID**: Cole seu Client ID
2. **Client Secret**: Cole seu Client Secret
3. Clique: **"Salvar Credenciais"**

### 3. Verificar Configuração

Após salvar, você verá:
- ✅ Mensagem de sucesso
- ✅ Status: "Configurado"
- ✅ Botão "Testar Conexão" disponível

---

## 🔍 VERIFICAÇÃO TÉCNICA

### Como verificar se foi salvo corretamente:

```bash
# No terminal do Replit, execute:
node -e "
const { Client } = require('pg');
const client = new Client({ connectionString: process.env.DATABASE_URL });
client.connect().then(() => {
  client.query('SELECT id, LEFT(client_id, 20) as client_id_preview FROM pluggy_config LIMIT 1')
    .then(res => {
      if (res.rows.length > 0) {
        console.log('✅ Credenciais Pluggy salvas no banco!');
        console.log('Preview:', res.rows[0]);
      } else {
        console.log('❌ Nenhuma credencial encontrada no banco');
      }
      client.end();
    });
});
"
```

**Resultado esperado:**
```
✅ Credenciais Pluggy salvas no banco!
Preview: { id: 1, client_id_preview: 'abc123...' }
```

---

## 📊 ESTRUTURA DO BANCO

### Tabela `pluggy_config`:

```sql
CREATE TABLE pluggy_config (
  id SERIAL PRIMARY KEY,
  client_id TEXT NOT NULL,        -- Criptografado com AES-256-GCM
  client_secret TEXT NOT NULL,    -- Criptografado com AES-256-GCM
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

**Segurança:**
- ✅ Dados criptografados em repouso
- ✅ Descriptografia apenas em memória
- ✅ Nunca exposto em logs
- ✅ Proteção via JWT (autenticação necessária)

---

## 🆘 TROUBLESHOOTING

### Problema: "Credenciais não encontradas"

**Causa:** Você colocou nos Secrets do Replit ao invés da interface

**Solução:**
1. Remova PLUGGY_CLIENT_ID e PLUGGY_CLIENT_SECRET dos Secrets (se existirem)
2. Configure via interface: `/faturamento` → **Configurações**
3. Preencha e salve

---

### Problema: "Erro ao salvar credenciais"

**Causa:** Banco de dados não criado

**Solução:**
```bash
# Criar tabelas
npm run db:push

# Reiniciar servidor
npm run dev
```

---

### Problema: "Conexão falhou ao testar"

**Causa:** Credenciais inválidas

**Solução:**
1. Verifique se copiou corretamente do dashboard Pluggy
2. Certifique-se que não tem espaços extras
3. Tente gerar novas credenciais no Pluggy

---

## ✅ CHECKLIST DE CONFIGURAÇÃO

- [ ] Acesse `/faturamento` → **Configurações**
- [ ] Cole Client ID do Pluggy
- [ ] Cole Client Secret do Pluggy
- [ ] Clique em **"Salvar Credenciais"**
- [ ] Veja mensagem de sucesso
- [ ] Teste a conexão
- [ ] ✅ Configuração completa!

---

## 📚 DOCUMENTOS RELACIONADOS

- `banco-CREDENTIALS_SYSTEM.md` - Sistema de credenciais completo
- `banco-PROBLEMA_PLUGGY_RESOLVIDO.md` - Troubleshooting Pluggy
- `banco-SETUP_RAPIDO_REPLIT.md` - Setup rápido

---

## 🎯 RESUMO EXECUTIVO

| Aspecto | ❌ Errado | ✅ Correto |
|---------|----------|-----------|
| **Onde configurar** | Secrets do Replit | Interface da aplicação |
| **URL de config** | N/A | `/faturamento` → Configurações |
| **Armazenamento** | Variáveis de ambiente | Banco PostgreSQL criptografado |
| **Segurança** | Baixa | Alta (AES-256-GCM) |

---

**🎉 NUNCA MAIS ERRE A CONFIGURAÇÃO DO PLUGGY!**
