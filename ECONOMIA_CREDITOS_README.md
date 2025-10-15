# 💰 ECONOMIA DE CRÉDITOS - README

## 🎯 O QUE É ISTO?

Documentação completa para **importar/exportar a plataforma SEM gastar créditos** do Replit Agent.

---

## 📊 COMPARAÇÃO

| Aspecto | ❌ Com Agent | ✅ Manual |
|---------|-------------|----------|
| **Créditos** | 1000-2000 | **0** |
| **Tempo** | 10-20 min | **5 min** |
| **Dificuldade** | Fácil | **Muito Fácil** |
| **Custo** | Alto | **Grátis** |

---

## 📚 DOCUMENTOS CRIADOS

### 🚀 Para Começar Rápido

1. **[INDICE_DOCUMENTACAO_ECONOMIA.md](INDICE_DOCUMENTACAO_ECONOMIA.md)**
   - **COMECE AQUI** - Índice completo
   - Navegação entre todos os guias
   - Fluxo recomendado

2. **[COMANDOS_RAPIDOS.md](COMANDOS_RAPIDOS.md)**
   - Cola-cola de 3 comandos
   - Setup em 5 minutos
   - Troubleshooting 1-linha

### 📖 Guias Completos

3. **[SETUP_MANUAL_ECONOMIA_CREDITOS.md](SETUP_MANUAL_ECONOMIA_CREDITOS.md)**
   - Passo a passo detalhado
   - Opções automática e manual
   - Troubleshooting completo
   - Checklists

4. **[GUIA_EXPORTACAO_IMPORTACAO.md](GUIA_EXPORTACAO_IMPORTACAO.md)**
   - Exportar código e dados
   - Importar em novo Repl
   - Backup e restore
   - Migração completa

### 🗄️ Recursos Técnicos

5. **[SQL_COMPLETO_TABELAS.sql](SQL_COMPLETO_TABELAS.sql)**
   - SQL de todas as 13 tabelas
   - Copiar e colar direto
   - Para Database → Query

6. **[SECRETS_TEMPLATE.env](SECRETS_TEMPLATE.env)**
   - Template de todas as secrets
   - Como obter credenciais
   - Verificação rápida

---

## ⚡ SETUP RÁPIDO (3 COMANDOS)

```bash
# 1. Instalar
npm install

# 2. Criar tabelas
node setup-replit-import.mjs

# 3. Iniciar
npm run dev
```

**Configurar secrets antes:**
- No painel 🔒 do Replit
- Ver `SECRETS_TEMPLATE.env`

---

## 🔄 FLUXO DE USO

### Primeira Importação

1. Import from GitHub
2. `npm install`
3. Configurar secrets (🔒)
4. `node setup-replit-import.mjs`
5. `npm run dev`

**Consultar:** `SETUP_MANUAL_ECONOMIA_CREDITOS.md`

### Exportar para Outro Repl

1. Export to GitHub
2. Salvar secrets
3. (Opcional) Backup dados
4. Importar no novo Repl
5. Repetir "Primeira Importação"

**Consultar:** `GUIA_EXPORTACAO_IMPORTACAO.md`

---

## 📋 CHECKLIST ESSENCIAL

### Antes de Começar
- [ ] Código no GitHub ou importado
- [ ] Secrets anotados (JWT_SECRET, PLUGGY_*, SUPABASE_*)

### Durante Setup
- [ ] `npm install` executado
- [ ] Secrets configurados no Repl
- [ ] Tabelas criadas (workspace + billing)
- [ ] Servidor rodando

### Verificação Final
- [ ] Login funcionando (admin@empresa.com / 123456)
- [ ] Dashboard carregando
- [ ] Workspace acessível
- [ ] Faturamento OK

---

## 🆘 TROUBLESHOOTING RÁPIDO

### Workspace Vazio
```bash
node setup-replit-import.mjs
```

### Erro PGRST205
```bash
node setup-replit-import.mjs && sleep 10 && npm run dev
```

### Tabelas Não Criadas
```sql
-- Copie SQL_COMPLETO_TABELAS.sql
-- Cole em: Database → Query → Execute
```

### Secrets Não Funcionam
```bash
# Reinicie workflow
npm run dev
```

---

## 💡 DICAS PRO

### Economize Ainda Mais Créditos

1. **Salve os secrets** em gerenciador de senhas
2. **Documente mudanças** importantes
3. **Use GitHub** para versionamento
4. **Faça backups** periódicos dos dados

### Automatize o Setup

Crie um script único:
```bash
#!/bin/bash
npm install
node setup-replit-import.mjs
npm run dev
```

Salve como `quick-setup.sh` e execute:
```bash
bash quick-setup.sh
```

---

## 📊 ESTRUTURA DA PLATAFORMA

### Frontend (React + Vite)
- Dashboard Executivo
- Workspace (Notion-like)
- Faturamento (Pluggy)
- Calendário (Google)

### Backend (Express)
- API REST
- Autenticação JWT
- Multi-tenant

### Bancos de Dados
- **PostgreSQL (Replit):** Billing/Pluggy (10 tabelas)
- **Supabase:** Workspace/CRM (3 tabelas)

---

## 🎯 PRÓXIMOS PASSOS

Após setup completo:

1. **Teste a aplicação**
   - Login com credenciais padrão
   - Navegue pelas funcionalidades
   - Conecte banco via Pluggy

2. **Personalize**
   - Altere credenciais
   - Configure integrações
   - Ajuste branding

3. **Deploy (opcional)**
   - Type: VM
   - Build: `npm run build`
   - Run: `npm start`

---

## 📞 SUPORTE

### Ordem de Consulta

1. **Problema específico?**
   - `COMANDOS_RAPIDOS.md` → Troubleshooting

2. **Precisa de detalhes?**
   - `SETUP_MANUAL_ECONOMIA_CREDITOS.md` → Passo a passo

3. **Migrar entre Repls?**
   - `GUIA_EXPORTACAO_IMPORTACAO.md` → Exportação/Importação

4. **Ver tudo?**
   - `INDICE_DOCUMENTACAO_ECONOMIA.md` → Índice completo

---

## ✅ RESUMO FINAL

### O Que Foi Criado

✅ **6 documentos** de economia de créditos  
✅ **SQL completo** de todas as tabelas  
✅ **Templates** de configuração  
✅ **Checklists** de verificação  
✅ **Troubleshooting** rápido  

### O Que Você Ganha

✅ **0 créditos** por importação  
✅ **5 minutos** de setup  
✅ **100% controle** do processo  
✅ **Reutilizável** infinitas vezes  

---

## 🎉 RESULTADO

**Antes:** Gastava 1000-2000 créditos toda vez

**Depois:** Gasta **0 créditos** para sempre! ✅

---

**📚 Comece em: [INDICE_DOCUMENTACAO_ECONOMIA.md](INDICE_DOCUMENTACAO_ECONOMIA.md)**
