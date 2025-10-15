# 📦 GUIA DE EXPORTAÇÃO E IMPORTAÇÃO

**Como mover a plataforma entre Repls SEM gastar créditos do Agent**

## 🎯 OBJETIVO

Exportar e importar a plataforma completa gastando **0 créditos**, fazendo tudo manualmente em 5 minutos.

---

## 📤 EXPORTAÇÃO (Repl Origem)

### 1. Exportar Código (GitHub)

**Opção A - Via Interface:**
1. Clique nos **3 pontinhos** ao lado do nome do Repl
2. Selecione **"Export to GitHub"**
3. Escolha repositório público ou privado
4. Clique em **"Export"**

**Opção B - Via Git (Terminal):**
```bash
git init
git add .
git commit -m "Export completo"
git remote add origin https://github.com/seu-usuario/seu-repo.git
git push -u origin main
```

### 2. Documentar Secrets

**Copie TODOS os secrets atuais:**

```bash
# No terminal do Repl origem
node -e "
console.log('JWT_SECRET=', process.env.JWT_SECRET);
console.log('PLUGGY_CLIENT_ID=', process.env.PLUGGY_CLIENT_ID);
console.log('PLUGGY_CLIENT_SECRET=', process.env.PLUGGY_CLIENT_SECRET);
console.log('REACT_APP_SUPABASE_URL=', process.env.REACT_APP_SUPABASE_URL);
console.log('REACT_APP_SUPABASE_ANON_KEY=', process.env.REACT_APP_SUPABASE_ANON_KEY);
"
```

**Salve a saída** em local seguro (arquivo .txt, gerenciador de senhas, etc).

### 3. Exportar Dados do Banco (Opcional)

**Se precisar dos dados (transações, faturas, etc):**

```bash
# Exportar para JSON
node -e "
const { Client } = require('pg');
const fs = require('fs');
const client = new Client({ connectionString: process.env.DATABASE_URL });

client.connect().then(async () => {
  const tables = ['pluggy_items', 'cached_transactions', 'cached_invoices'];
  const backup = {};
  
  for (const table of tables) {
    const res = await client.query(\`SELECT * FROM \${table}\`);
    backup[table] = res.rows;
  }
  
  fs.writeFileSync('backup.json', JSON.stringify(backup, null, 2));
  console.log('✅ Backup salvo em backup.json');
  client.end();
});
"
```

**Baixe o arquivo `backup.json`** gerado.

---

## 📥 IMPORTAÇÃO (Repl Destino)

### 1. Importar Código do GitHub

**No Replit:**
1. Clique em **"Create Repl"**
2. Selecione **"Import from GitHub"**
3. Cole a URL do repositório
4. Clique em **"Import from GitHub"**

### 2. Instalar Dependências

```bash
npm install
```

### 3. Configurar Secrets

**No painel Secrets (🔒), adicione os valores salvos:**

```
JWT_SECRET=valor_copiado
PLUGGY_CLIENT_ID=valor_copiado
PLUGGY_CLIENT_SECRET=valor_copiado
REACT_APP_SUPABASE_URL=valor_copiado
REACT_APP_SUPABASE_ANON_KEY=valor_copiado
```

### 4. Criar Tabelas do Banco

**Opção A - Scripts Automáticos:**
```bash
# Workspace
node setup-replit-import.mjs

# Billing (force para evitar prompts)
npm run db:push --force
```

**Opção B - SQL Manual:**
```bash
# Copie o conteúdo de SQL_COMPLETO_TABELAS.sql
# Cole em: Database → Query → Execute
```

### 5. Importar Dados (Opcional)

**Se fez backup de dados:**

1. Faça upload do `backup.json` no Repl
2. Execute:

```bash
node -e "
const { Client } = require('pg');
const fs = require('fs');
const client = new Client({ connectionString: process.env.DATABASE_URL });

const backup = JSON.parse(fs.readFileSync('backup.json'));

client.connect().then(async () => {
  for (const [table, rows] of Object.entries(backup)) {
    if (rows.length === 0) continue;
    
    const cols = Object.keys(rows[0]).join(', ');
    
    for (const row of rows) {
      const values = Object.values(row).map(v => 
        v === null ? 'NULL' : typeof v === 'object' ? \`'\${JSON.stringify(v)}'\` : \`'\${v}'\`
      ).join(', ');
      
      await client.query(\`INSERT INTO \${table} (\${cols}) VALUES (\${values}) ON CONFLICT DO NOTHING\`);
    }
    
    console.log(\`✅ \${rows.length} linhas importadas para \${table}\`);
  }
  
  client.end();
});
"
```

### 6. Iniciar Servidor

```bash
npm run dev
```

### 7. Verificar Funcionamento

- Acesse a URL do preview
- Login: `admin@empresa.com` / `123456`
- Teste Dashboard, Workspace, Faturamento

---

## ✅ CHECKLIST DE EXPORTAÇÃO

- [ ] Código exportado para GitHub
- [ ] Secrets salvos (JWT_SECRET, PLUGGY_*, SUPABASE_*)
- [ ] Dados do banco exportados (se necessário)
- [ ] URLs e credenciais documentadas

---

## ✅ CHECKLIST DE IMPORTAÇÃO

- [ ] Código importado do GitHub
- [ ] `npm install` executado
- [ ] Secrets configurados no novo Repl
- [ ] Tabelas criadas (setup + db:push)
- [ ] Dados importados (se necessário)
- [ ] Servidor iniciado e funcionando
- [ ] Login testado

---

## 💰 ECONOMIA DE CRÉDITOS

| Método | Créditos Gastos | Tempo |
|--------|----------------|-------|
| **Com Agent** | 1000-2000 | 10-20 min |
| **Manual (este guia)** | **0** | **5 min** |

**Economia:** 100% dos créditos ✅

---

## 🆘 TROUBLESHOOTING RÁPIDO

### Erro ao importar dados
```bash
# Limpe as tabelas primeiro
node -e "
const { Client } = require('pg');
const client = new Client({ connectionString: process.env.DATABASE_URL });
client.connect().then(async () => {
  await client.query('TRUNCATE TABLE cached_transactions, cached_invoices, pluggy_items CASCADE');
  console.log('✅ Tabelas limpas');
  client.end();
});
"
# Depois importe novamente
```

### Workspace vazio após importação
```bash
node setup-replit-import.mjs
```

### Secrets não reconhecidos
```bash
# Reinicie o workflow
# Tools → Stop all
# npm run dev
```

---

## 📚 DOCUMENTOS DE APOIO

- `SETUP_MANUAL_ECONOMIA_CREDITOS.md` - Setup manual completo
- `COMANDOS_RAPIDOS.md` - Cola-cola de comandos
- `SQL_COMPLETO_TABELAS.sql` - SQL das tabelas
- `SECRETS_TEMPLATE.env` - Template de secrets

---

**🎉 PRONTO! Plataforma migrada com 0 créditos!**
