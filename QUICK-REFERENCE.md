# ⚡ Referência Rápida - Setup Replit

## 🤖 Para o Agente IA

### Primeira Importação do GitHub:

```bash
# 1. Instalar dependências
npm install

# 2. Configurar tabelas workspace do Supabase
node setup-replit-import.mjs

# 3. Configurar e iniciar workflow
# Usar tool: workflows_set_run_config_tool
# Nome: "Dev Server"
# Command: "npm run dev"
# Port: 5000

# 4. Verificar logs e funcionamento
# refresh_all_logs

# 5. Configurar deploy
# deploy_config_tool: vm, build: npm run build, run: npm start

# 6. Verificar
# Screenshot de /
```

---

## 👤 Para Humanos

### Setup Completo (30 segundos):

1. **Execute:**
   ```bash
   npm install
   node setup-replit-import.mjs
   npm run dev
   ```

2. **Acesse:** http://localhost:5000

3. **Configure credenciais (opcional):**
   - Acesse `/faturamento` → **Configurações** para Pluggy
   - Acesse `/configuracoes` para Supabase e Google Calendar

---

## 🆘 Problemas?

### Erro PGRST205
```bash
node setup-replit-import.mjs
# Aguarde 10 segundos
# Reinicie o servidor
```

### Workspace vazio
```bash
node setup-replit-import.mjs
```

### Credenciais faltando
- Configure as credenciais via interface web em `/configuracoes` ou `/faturamento`
- Não é necessário usar Replit Secrets

---

## 📚 Documentação Completa

- **replit.md** - Instruções detalhadas (LEIA PRIMEIRO)
- **AGENTE-LEIA-ISTO.md** - Guia específico para IA
- **SETUP_SUPABASE.md** - Guia de setup do Supabase
- **README.md** - Apresentação do projeto

---

**Login padrão:**
- Email: admin@empresa.com
- Senha: 123456
