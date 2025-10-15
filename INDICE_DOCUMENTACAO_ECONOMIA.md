# 📚 ÍNDICE DE DOCUMENTAÇÃO - ECONOMIA DE CRÉDITOS

**Guia completo para importar/exportar a plataforma SEM gastar créditos do Replit Agent**

---

## 🚀 INÍCIO RÁPIDO (ESCOLHA UM)

### Para Primeira Importação
📄 **[COMANDOS_RAPIDOS.md](COMANDOS_RAPIDOS.md)**
- 3 comandos essenciais
- 5 minutos de setup
- Cola-cola pronto

### Para Setup Detalhado
📄 **[SETUP_MANUAL_ECONOMIA_CREDITOS.md](SETUP_MANUAL_ECONOMIA_CREDITOS.md)**
- Passo a passo completo
- Troubleshooting incluído
- Verificações e checklist

---

## 📦 EXPORTAÇÃO E IMPORTAÇÃO

### Mover Entre Repls
📄 **[GUIA_EXPORTACAO_IMPORTACAO.md](GUIA_EXPORTACAO_IMPORTACAO.md)**
- Exportar código e dados
- Importar em novo Repl
- Backup e restore

---

## 🗄️ BANCO DE DADOS

### SQL Completo
📄 **[SQL_COMPLETO_TABELAS.sql](SQL_COMPLETO_TABELAS.sql)**
- Todas as 13 tabelas
- Copiar e colar direto
- Para Database → Query do Replit

### Scripts Automáticos
```bash
# Workspace (Supabase)
node setup-replit-import.mjs

# Billing (PostgreSQL)
npm run db:push --force
```

---

## 🔒 CONFIGURAÇÃO

### Secrets Template
📄 **[SECRETS_TEMPLATE.env](SECRETS_TEMPLATE.env)**
- Lista de todas as secrets
- Como obter cada credencial
- Verificação rápida

### Secrets Necessários
```
JWT_SECRET                    # Obrigatório
PLUGGY_CLIENT_ID             # Obrigatório  
PLUGGY_CLIENT_SECRET         # Obrigatório
REACT_APP_SUPABASE_URL       # Opcional
REACT_APP_SUPABASE_ANON_KEY  # Opcional
```

---

## 💡 FLUXO RECOMENDADO

### Primeira Vez (Importação do GitHub)

1. **Importar código**
   - Create Repl → Import from GitHub
   - Cole URL do repositório

2. **Instalar dependências**
   ```bash
   npm install
   ```

3. **Configurar secrets**
   - Use `SECRETS_TEMPLATE.env` como guia
   - Configure no painel 🔒 do Replit

4. **Criar tabelas**
   ```bash
   node setup-replit-import.mjs
   npm run db:push --force
   ```

5. **Iniciar**
   ```bash
   npm run dev
   ```

**Consultar:** `SETUP_MANUAL_ECONOMIA_CREDITOS.md`

---

### Exportar para Outro Repl

1. **Exportar código**
   - GitHub export via interface
   - Ou git push manual

2. **Salvar secrets**
   ```bash
   node -e "console.log('JWT_SECRET=', process.env.JWT_SECRET)"
   # Salvar output
   ```

3. **Backup dados (opcional)**
   - Ver seção em `GUIA_EXPORTACAO_IMPORTACAO.md`

4. **Importar no novo Repl**
   - Seguir passos da "Primeira Vez"

**Consultar:** `GUIA_EXPORTACAO_IMPORTACAO.md`

---

## 📊 COMPARAÇÃO DE MÉTODOS

| Aspecto | Com Agent | Manual (estes guias) |
|---------|-----------|---------------------|
| **Créditos** | 1000-2000 | **0** ✅ |
| **Tempo** | 10-20 min | **5 min** ✅ |
| **Complexidade** | Simples | Muito Simples |
| **Controle** | Baixo | **Alto** ✅ |
| **Custo** | Alto | **Grátis** ✅ |

---

## 🆘 TROUBLESHOOTING

### Problemas Comuns

**Workspace vazio:**
```bash
node setup-replit-import.mjs
```

**Erro PGRST205:**
```bash
node setup-replit-import.mjs && sleep 10 && npm run dev
```

**Tabelas não criadas:**
```bash
# Copie SQL_COMPLETO_TABELAS.sql
# Cole em: Database → Query → Execute
```

**Secrets não funcionam:**
```bash
# Reinicie o servidor
npm run dev
```

---

## 📁 ESTRUTURA DOS ARQUIVOS

```
📚 DOCUMENTAÇÃO DE ECONOMIA
├── 📄 INDICE_DOCUMENTACAO_ECONOMIA.md    ← VOCÊ ESTÁ AQUI
├── 📄 COMANDOS_RAPIDOS.md                ← Cola-cola 3 comandos
├── 📄 SETUP_MANUAL_ECONOMIA_CREDITOS.md  ← Guia completo
├── 📄 GUIA_EXPORTACAO_IMPORTACAO.md      ← Exportar/Importar
├── 📄 SQL_COMPLETO_TABELAS.sql           ← Todas as tabelas
└── 📄 SECRETS_TEMPLATE.env               ← Template de secrets

📚 DOCUMENTAÇÃO ORIGINAL
├── 📄 README.md                          ← Visão geral do projeto
├── 📄 replit.md                          ← Documentação principal
├── 📄 QUICK-REFERENCE.md                 ← Referência rápida
└── 📄 AGENTE-LEIA-ISTO.md               ← Guia para Agent
```

---

## ✅ CHECKLIST GERAL

### Setup Inicial
- [ ] Código importado do GitHub
- [ ] `npm install` executado
- [ ] Secrets configurados (5 secrets)
- [ ] Tabelas workspace criadas
- [ ] Tabelas billing criadas
- [ ] Servidor rodando (`npm run dev`)
- [ ] Login testado (admin@empresa.com / 123456)

### Verificação Final
- [ ] Dashboard carregando
- [ ] Workspace funcionando
- [ ] Faturamento acessível
- [ ] API respondendo
- [ ] Sem erros no console

---

## 🎯 PRÓXIMOS PASSOS

Após o setup:

1. **Teste a plataforma**
   - Login: `admin@empresa.com` / `123456`
   - Navegue pelas abas
   - Conecte banco via Pluggy

2. **Configure deploy (opcional)**
   - Clique em "Deploy"
   - Type: VM
   - Build: `npm run build`
   - Run: `npm start`

3. **Personalize**
   - Altere credenciais padrão
   - Configure integrações
   - Ajuste tema/branding

---

## 💰 ECONOMIA TOTAL

**Antes:** ~1000-2000 créditos por importação

**Depois:** **0 créditos** ✅

**Tempo economizado:** De 20 min → 5 min

---

## 📞 SUPORTE

**Problemas não resolvidos?**

1. Verifique todos os checklists
2. Consulte seção Troubleshooting
3. Revise logs do servidor
4. Verifique secrets no painel 🔒

**Documentos de apoio:**
- `SETUP_MANUAL_ECONOMIA_CREDITOS.md` - Troubleshooting detalhado
- `GUIA_EXPORTACAO_IMPORTACAO.md` - Migração entre Repls
- `replit.md` - Documentação técnica completa

---

**🎉 Com estes guias, você importa a plataforma quantas vezes quiser SEM gastar créditos!**
