# 🚀 IMPORTAÇÃO ZERO CRÉDITOS - GUIA VISUAL SIMPLES

## ⚡ 4 PASSOS SIMPLES = 0 CRÉDITOS

### PASSO 1: Importar do GitHub (SEM Agent)
```
1. Acesse: https://replit.com/import
2. Cole URL do GitHub
3. ❌ PULE o Agent quando aparecer "Let Agent set this up"
4. Clique: "Import without setup" ou "Skip"
```

### PASSO 2: Criar Banco (pela UI)
```
1. Tools → Database
2. Create PostgreSQL Database
3. Aguarde (DATABASE_URL será criado automaticamente)
```

### PASSO 3: 3 Comandos no Shell
```bash
npm install
npm run db:push
npm run dev
```

### PASSO 4: Configurar Credenciais (pela Interface)
```
1. Pluggy: /faturamento → Configurações
2. Supabase: /configuracoes
3. Pronto!
```

---

## 💸 COMPARAÇÃO

| Método | Créditos Gastos | Tempo |
|--------|----------------|-------|
| ❌ Com Agent | 1000-2000 | 5-10 min |
| ✅ Manual (este guia) | **0** | 3 min |

---

## 📦 EXPORTAÇÃO (Antes de Migrar)

### 1. Salvar Credenciais (Manual)
```
Pluggy: /faturamento → Configurações → Copiar Client ID e Secret
Supabase: /configuracoes → Copiar URL e Anon Key
Salvar em arquivo local!
```

### 2. Backup do Banco (Se tem dados)
```bash
pg_dump $DATABASE_URL > backup.sql
# Baixar arquivo pelo Files
```

### 3. Exportar Código
```
Melhor: git push (já está no GitHub)
Alternativa: ... → Download as zip
```

---

## ✅ CHECKLIST RÁPIDO

**Antes de Exportar:**
- [ ] Salvei todas as credenciais em arquivo local
- [ ] Fiz backup do banco PostgreSQL (se tenho dados)
- [ ] Fiz git push ou download ZIP

**Ao Importar em Novo Replit:**
- [ ] Importei do GitHub SEM usar Agent
- [ ] Criei banco PostgreSQL via Tools → Database
- [ ] Executei: npm install
- [ ] Executei: npm run db:push
- [ ] Executei: npm run dev
- [ ] Reconfigurei credenciais pela interface
- [ ] Restaurei backup do banco (se tinha dados)

**✅ Pronto! 0 créditos gastos!**

---

## 🔧 SCRIPTS AUTOMATIZADOS

Se preferir automação completa:

```bash
# Setup completo automatizado
bash setup-import-zero-credits.sh

# Validar tudo
bash validar-setup.sh
```

---

## ❓ FAQ

**P: Por que o Agent gasta créditos?**
R: Porque ele analisa o código, configura tudo, cria banco, etc. Gastando 1000-2000 créditos.

**P: É seguro pular o Agent?**
R: Sim! Os scripts fazem exatamente a mesma coisa, mas de forma automatizada.

**P: E se eu já importei com o Agent?**
R: Não tem problema. Na próxima importação use este guia.

**P: Onde ficam as credenciais?**
R: No banco PostgreSQL e em arquivos JSON locais. Não use Replit Secrets!

**P: Preciso reconfigurar tudo?**
R: Só as credenciais (5 minutos). O resto é automático.

---

## 🎯 O QUE É PRESERVADO 100%

✅ Todo código-fonte  
✅ Todas as configurações  
✅ Todos os arquivos  
✅ Schema do banco (10 tabelas)  
✅ Workflows  
✅ Deployment config  

**O que você precisa reconfigurar:**
- Credenciais (Pluggy, Supabase, etc)
- Dados do banco (se fez backup, restaurar)

---

## 📞 AJUDA

Se algo der errado:

1. Leia: **TROUBLESHOOTING_FATURAS.md**
2. Execute: `bash validar-setup.sh`
3. Verifique logs: `npm run dev` (ver mensagens de erro)
