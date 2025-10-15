# ⚡ COMANDOS RÁPIDOS - COLA COLA

**Para importar a plataforma SEM usar créditos do Agent**

## 🚀 SETUP COMPLETO (3 comandos)

```bash
# 1. Instalar dependências
npm install

# 2. Criar tabelas Workspace
node setup-replit-import.mjs

# 3. Iniciar servidor
npm run dev
```

## 🔒 CONFIGURAÇÕES NECESSÁRIAS

### Secrets do Replit (🔒) - APENAS SE USAR WORKSPACE:
```
REACT_APP_SUPABASE_URL=https://seu-projeto.supabase.co
REACT_APP_SUPABASE_ANON_KEY=sua_chave_supabase
```

### ⚠️ Credenciais Pluggy - VIA INTERFACE DA APLICAÇÃO:
**NÃO coloque nos Secrets!** Configure em:
1. Acesse: `/faturamento` → **Configurações**
2. Preencha: Client ID e Client Secret
3. Clique: **Salvar Credenciais**
4. Credenciais salvas **criptografadas** no banco de dados ✅

## 📊 CRIAR TABELAS MANUALMENTE

Se `npm run db:push` pedir confirmação, use:

```bash
npm run db:push --force
```

Ou copie o SQL completo de `SETUP_MANUAL_ECONOMIA_CREDITOS.md` e cole no Database → Query do Replit.

## 🆘 TROUBLESHOOTING 1-LINHA

```bash
# Erro PGRST205 ou Workspace vazio
node setup-replit-import.mjs && sleep 10 && npm run dev

# Recriar TODAS as tabelas (cuidado: apaga dados!)
# Copie SQL do arquivo SETUP_MANUAL_ECONOMIA_CREDITOS.md
```

## 📱 LOGIN PADRÃO

```
Email: admin@empresa.com
Senha: 123456
```

## 🚢 DEPLOY

1. Clique em **Deploy** no Replit
2. Deployment type: **VM**
3. Build: `npm run build`
4. Run: `npm start`

---

**💰 ECONOMIA:** 0 créditos vs 1000-2000 créditos com Agent
