# ✅ CHECKLIST DE IMPORTAÇÃO - ZERO CRÉDITOS

Use este checklist para validar que tudo foi preservado após importação.

---

## 📋 ANTES DA IMPORTAÇÃO

### Exportação
- [ ] Código commitado e pushed para GitHub
- [ ] Secrets anotados (PLUGGY_CLIENT_ID, PLUGGY_CLIENT_SECRET, etc)
- [ ] Backup do banco criado (se tiver dados): `backup_database.sql`
- [ ] Configs da plataforma salvas: `BACKUP_CONFIGS.json`
- [ ] Documentação atualizada no replit.md

---

## 📥 DURANTE A IMPORTAÇÃO

### GitHub Import (0 créditos)
- [ ] Importado via https://replit.com/import
- [ ] Selecionado o repositório correto
- [ ] **PULADO o Agent** (Skip / Set up manually)
- [ ] Privacy settings configurados

---

## ⚙️ APÓS A IMPORTAÇÃO

### Setup Automatizado
- [ ] Executado: `npm install`
- [ ] Banco PostgreSQL criado via UI (Tools → Database)
- [ ] Executado: `bash setup-import-zero-credits.sh`
- [ ] Script concluído sem erros

### Secrets (via Tools → Secrets)
- [ ] `DATABASE_URL` - ✅ Criado automaticamente
- [ ] `PLUGGY_CLIENT_ID` - Adicionado (se usar Pluggy)
- [ ] `PLUGGY_CLIENT_SECRET` - Adicionado (se usar Pluggy)
- [ ] `REACT_APP_SUPABASE_URL` - Adicionado (se usar Supabase)
- [ ] `REACT_APP_SUPABASE_ANON_KEY` - Adicionado (se usar Supabase)

### Validação Automatizada
- [ ] Executado: `bash validar-setup.sh`
- [ ] Validação passou sem erros críticos
- [ ] Avisos (warnings) verificados e ok

---

## 🧪 TESTES DE FUNCIONALIDADE

### Frontend
- [ ] Aplicação iniciou: `npm run dev`
- [ ] Dashboard carrega sem erros
- [ ] Navegação funciona (Dashboard, Faturamento, Configurações)
- [ ] HMR (Hot reload) funcionando

### Backend
- [ ] API responde: teste `/api/health` ou qualquer endpoint
- [ ] Logs do servidor sem erros críticos
- [ ] Banco de dados acessível

### Banco de Dados
- [ ] Tabelas criadas (10 tabelas esperadas)
- [ ] Dados restaurados (se tinha backup)
- [ ] Conexão funcionando

### Integrações
- [ ] Pluggy: Tela de conexão acessível em `/faturamento`
- [ ] Supabase: Config acessível em `/settings` ou `/configuracoes`
- [ ] N8N: Config acessível se configurado

---

## 🎯 FUNCIONALIDADES PRINCIPAIS

### Dashboard Executivo
- [ ] Métricas exibindo (mesmo que mock)
- [ ] Gráficos renderizando
- [ ] Status de automação acessível

### Faturamento (Pluggy)
- [ ] Página `/faturamento` carrega
- [ ] Botão "Conectar Banco" visível
- [ ] Sidebar com items funciona
- [ ] Configurações acessíveis

### Workspace (se usar)
- [ ] Páginas acessíveis
- [ ] Editor funcionando
- [ ] Databases/Kanban ok

### Configurações
- [ ] Página `/settings` ou `/configuracoes` carrega
- [ ] Formulários de integração acessíveis
- [ ] Salvamento funcionando

---

## 🚀 DEPLOYMENT

### Configuração
- [ ] Deployment configurado (VM, Autoscale, ou Static)
- [ ] Build command: `npm run build`
- [ ] Run command: `npm start`
- [ ] Porta: 5000

### Teste de Build (opcional)
- [ ] `npm run build` executa sem erros
- [ ] Pasta `dist/` criada com arquivos
- [ ] Build otimizado para produção

---

## 📊 PRESERVAÇÃO 100%

### Código
- [ ] ✅ Todo código-fonte presente
- [ ] ✅ Estrutura de diretórios preservada
- [ ] ✅ Arquivos de config preservados

### Configurações
- [ ] ✅ .replit configurado
- [ ] ✅ .gitignore presente
- [ ] ✅ package.json intacto
- [ ] ✅ vite.config.ts com allowedHosts: true

### Dados
- [ ] ✅ Schema do banco aplicado
- [ ] ✅ Dados restaurados (se tinha backup)
- [ ] ✅ Configs da plataforma restauradas

### Automações
- [ ] ✅ automation-state.json presente (se existia)
- [ ] ✅ Workflows configurados
- [ ] ✅ Scripts de setup funcionando

---

## 💰 ECONOMIA DE CRÉDITOS

### Verificação Final
- [ ] ✅ Setup feito 100% via scripts
- [ ] ✅ ZERO interação com Agent
- [ ] ✅ ZERO créditos gastos
- [ ] ✅ Plataforma 100% funcional

---

## ⚠️ TROUBLESHOOTING

### Se algo falhar:

**Erro ao criar tabelas:**
```bash
npm run db:push --force
```

**Banco não conecta:**
```bash
# Verificar DATABASE_URL
echo $DATABASE_URL
# Recriar banco via UI se necessário
```

**Frontend não carrega:**
```bash
# Verificar vite.config.ts
grep allowedHosts vite.config.ts
# Deve ter: allowedHosts: true
```

**Secrets não funcionam:**
```bash
# Verificar via Shell
env | grep PLUGGY
env | grep SUPABASE
```

---

## ✅ CONCLUSÃO

**Status:** [ ] Tudo OK - Plataforma 100% preservada com 0 créditos gastos!

**Data da importação:** _______________

**Tempo total de setup:** _______________

**Créditos do Agent gastos:** 0 ✅
