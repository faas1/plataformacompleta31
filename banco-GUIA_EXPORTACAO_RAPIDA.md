# 📦 Guia Rápido de Exportação/Importação

> **Otimizado para gastar MENOS créditos na importação**

## ⚡ Antes de Exportar (Salvar Secrets)

As credenciais NÃO vão no ZIP. Salve em local seguro:

```bash
# Replit Secrets (Tools → Secrets)
PLUGGY_CLIENT_ID=seu_client_id
PLUGGY_CLIENT_SECRET=seu_client_secret
```

**Obter em:** https://dashboard.pluggy.ai/

## 📥 Importar no Novo Replit

### Passo 0: ⚡ VERIFICAÇÃO PRÉ-VOO (Para Agente Replit)

**IMPORTANTE para o Agente:** Execute estas verificações ANTES de fazer qualquer ação:

```bash
# Verificar dependências instaladas
[ -d "node_modules" ] && echo "✅ Dependências OK" || echo "❌ Precisa: npm install"

# Verificar secrets do Pluggy
[ -n "$PLUGGY_CLIENT_ID" ] && [ -n "$PLUGGY_CLIENT_SECRET" ] && echo "✅ Secrets OK" || echo "❌ Precisa configurar secrets"

# Verificar workflow
ps aux | grep "npm run dev" | grep -v grep && echo "✅ Servidor rodando" || echo "❌ Precisa iniciar servidor"

# Verificar deployment
grep -q "autoscale" .replit.deploy.toml 2>/dev/null && echo "✅ Deployment OK" || echo "❌ Deployment precisa ser configurado"
```

**Regra:** Execute APENAS os comandos necessários baseado na verificação acima!

### Passo 1: Upload do ZIP
1. Replit.com → Import from Upload
2. Fazer upload do ZIP

### Passo 2: Configurar Secrets (se verificação mostrou "❌")
1. Tools → Secrets
2. Adicionar `PLUGGY_CLIENT_ID` e `PLUGGY_CLIENT_SECRET`

### Passo 3: Executar comandos necessários (verificar primeiro!)

```bash
# SOMENTE se node_modules não existe:
npm install

# SOMENTE se schema não existe ou mudou:
npm run db:push

# SOMENTE se servidor não está rodando:
npm run dev
```

### Passo 4: Verificar

```bash
# Testar API
curl http://localhost:5000/api/pluggy/test-credentials
```

**Pronto!** ✅ Acesse: http://localhost:5000

## 💰 Economia de Créditos

**Antes:** 10+ comandos, múltiplas edições manuais
**Agora:** **2 comandos apenas!**

### O que já está configurado automaticamente:
- ✅ Workflow (porta 5000)
- ✅ Vite config (allowedHosts: true)
- ✅ Deployment (Autoscale)
- ✅ Database schema
- ✅ .gitignore otimizado

### O que NÃO precisa fazer:
- ❌ Criar workflow manualmente
- ❌ Configurar deployment
- ❌ Editar vite.config.ts
- ❌ Configurar banco manualmente

## 🔍 Verificar Funcionamento

1. ✅ Site carrega em português
2. ✅ Menu lateral: Conectar Banco, Dashboard, Anexos, Configurações
3. ✅ Servidor rodando na porta 5000 sem erros

## 🐛 Troubleshooting

### Erro: "Credenciais não configuradas"
→ Adicione Secrets (Passo 2)

### Erro: "DATABASE_URL not found"  
→ Database já está provisionado. Apenas execute `npm run db:push`

### Erro ao conectar banco
→ Configure credenciais em Configurações ou Secrets

## 📋 Checklist Final

- [ ] Secrets salvos (PLUGGY_CLIENT_ID, PLUGGY_CLIENT_SECRET)
- [ ] ZIP baixado
- [ ] Importado no novo Replit
- [ ] Secrets adicionados no novo Replit
- [ ] `npm install` executado
- [ ] `npm run db:push` executado
- [ ] Site funcionando

---

**Tempo total:** < 3 minutos ⚡  
**Créditos gastos:** Mínimo possível ✅
