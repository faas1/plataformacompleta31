# ✅ CHECKLIST PÓS-IMPORTAÇÃO - VALIDAÇÃO COMPLETA

> **OBJETIVO:** Garantir que tudo está funcionando 100% após importar no Replit

---

## 🚀 PASSO 1: COMANDOS OBRIGATÓRIOS

Execute EXATAMENTE nesta ordem:

```bash
# 1. Instalar dependências
npm install

# 2. Sincronizar banco de dados
npm run db:push

# 3. Iniciar servidor
npm run dev
```

**Tempo esperado:** 1-2 minutos  
**Resultado esperado:** Servidor rodando na porta 5000

---

## 🔍 PASSO 2: VERIFICAÇÕES AUTOMÁTICAS

### 2.1. Estrutura de Diretórios

```bash
# Verificar diretórios principais (deve retornar 3)
ls -d client server shared 2>/dev/null | wc -l
```
✅ **Esperado:** `3`

### 2.2. Contagem de Arquivos TypeScript

```bash
# Contar arquivos TS/TSX (deve retornar ~96)
find client server shared -type f \( -name "*.ts" -o -name "*.tsx" \) 2>/dev/null | wc -l
```
✅ **Esperado:** `~96` arquivos

### 2.3. Dependências Instaladas

```bash
# Verificar node_modules
test -d node_modules && echo "OK" || echo "FALHOU"
```
✅ **Esperado:** `OK`

### 2.4. Banco de Dados

```bash
# Verificar DATABASE_URL
echo $DATABASE_URL | grep -q "postgresql" && echo "OK" || echo "FALHOU"
```
✅ **Esperado:** `OK`

### 2.5. Servidor Rodando

```bash
# Verificar se porta 5000 está em uso
netstat -tuln 2>/dev/null | grep -q ":5000" && echo "OK" || echo "FALHOU"
```
✅ **Esperado:** `OK`

---

## 🌐 PASSO 3: VERIFICAÇÃO DA INTERFACE

### 3.1. Abrir Preview do Replit

1. Clique no botão **Preview** (ou **Webview**)
2. Aguarde a página carregar

### 3.2. Elementos Visuais Esperados

#### ✅ Página Inicial (Home)
- [ ] Logo "Faturamento" no canto superior esquerdo
- [ ] Título: **"Conecte suas Contas Bancárias"**
- [ ] Subtítulo em português
- [ ] Botão: **"+ Conectar Novo Banco"**
- [ ] 3 cards informativos:
  - 🔒 Seguro (QR Code)
  - ⚡ Rápido
  - 📊 Completo

#### ✅ Menu Lateral (Sidebar)
- [ ] Conectar Banco
- [ ] Dashboard
- [ ] Anexos
- [ ] Configurações

#### ✅ Tema e Estilo
- [ ] Tema escuro (dark mode)
- [ ] Cores azul/roxo
- [ ] Interface responsiva
- [ ] Ícones Lucide React visíveis

---

## ⚙️ PASSO 4: VERIFICAÇÃO DE CONFIGURAÇÕES

### 4.1. Vite Config

```bash
# Verificar allowedHosts (CRÍTICO)
grep -q "allowedHosts: true" vite.config.ts && echo "OK" || echo "FALHOU"

# Verificar porta 5000
grep -q "port: 5000" vite.config.ts && echo "OK" || echo "FALHOU"

# Verificar host 0.0.0.0
grep -q 'host: "0.0.0.0"' vite.config.ts && echo "OK" || echo "FALHOU"
```

✅ **Esperado:** Todos `OK`

### 4.2. Package.json Scripts

```bash
# Verificar scripts essenciais
grep -q '"dev":' package.json && echo "OK" || echo "FALHOU"
grep -q '"build":' package.json && echo "OK" || echo "FALHOU"
grep -q '"start":' package.json && echo "OK" || echo "FALHOU"
grep -q '"db:push":' package.json && echo "OK" || echo "FALHOU"
```

✅ **Esperado:** Todos `OK`

---

## 🔑 PASSO 5: CREDENCIAIS PLUGGY (OPCIONAL)

### 5.1. Verificar Secrets do Replit

```bash
# Via terminal
echo $PLUGGY_CLIENT_ID
echo $PLUGGY_CLIENT_SECRET
```

### 5.2. Configurar via Interface

1. Abrir **Preview**
2. Ir em **Configurações** (menu lateral)
3. Adicionar:
   - Client ID do Pluggy
   - Client Secret do Pluggy

**Nota:** Pode ser configurado depois. Plataforma funciona sem, mas não conecta bancos.

---

## 📊 PASSO 6: TESTES FUNCIONAIS

### 6.1. Navegação

- [ ] Clicar em "Dashboard" → Deve mostrar página vazia (sem bancos)
- [ ] Clicar em "Anexos" → Deve mostrar interface de upload
- [ ] Clicar em "Configurações" → Deve mostrar formulário de credenciais
- [ ] Clicar em "Conectar Banco" → Volta para Home

### 6.2. Responsividade

- [ ] Redimensionar janela → Menu lateral deve adaptar
- [ ] Mobile view → Menu deve colapsar

### 6.3. Console do Navegador

1. Abrir DevTools (F12)
2. Ir na aba **Console**
3. Verificar mensagens

✅ **Esperado:**
- `[vite] connected.`
- Mensagens de debug da aplicação
- **SEM** erros vermelhos críticos

❌ **Erros aceitáveis:**
- "Credenciais do Pluggy não configuradas" (normal sem credenciais)
- Avisos de PostCSS (não afetam funcionamento)

---

## 🚀 PASSO 7: DEPLOY (OPCIONAL)

### 7.1. Verificar Configuração de Deploy

Deve estar no arquivo `.replit` ou configurações:

```yaml
deployment_target: autoscale
build: npm run build
run: npm run start
```

### 7.2. Testar Build

```bash
# Testar build local
npm run build
```

✅ **Esperado:** Build sem erros em `dist/`

---

## 🐛 TROUBLESHOOTING RÁPIDO

### Problema: Interface não carrega

**Soluções:**
1. Verificar se workflow está rodando: `Workflows` → `Server` → Status
2. Restart workflow: Parar e iniciar novamente
3. Verificar logs: Console do workflow

### Problema: "EADDRINUSE port 5000"

**Solução:**
```bash
pkill -f "tsx server/index.ts"
npm run dev
```

### Problema: Página em branco

**Soluções:**
1. Limpar cache: Ctrl + Shift + R (hard refresh)
2. Verificar console do navegador (F12)
3. Verificar se `client/index.html` existe

### Problema: "DATABASE_URL not found"

**Solução:**
1. Tools → Database
2. Create PostgreSQL Database
3. Aguardar provisionamento
4. Executar `npm run db:push` novamente

### Problema: Vite não conecta (reconnecting...)

**Soluções:**
1. Verificar `allowedHosts: true` em `vite.config.ts`
2. Restart workflow
3. Hard refresh no navegador

### Problema: Estilos não carregam

**Solução:**
```bash
# Reinstalar Tailwind
npm install tailwindcss@latest postcss@latest autoprefixer@latest
npm run dev
```

---

## ✅ VALIDAÇÃO FINAL - CHECKLIST COMPLETO

### Infraestrutura
- [ ] DATABASE_URL existe
- [ ] node_modules instalado (512 pacotes)
- [ ] Schema do banco sincronizado (8 tabelas)
- [ ] Servidor rodando na porta 5000
- [ ] Workflow configurado e ativo

### Código Fonte
- [ ] client/ existe com 86 arquivos
- [ ] server/ existe com 6 arquivos
- [ ] shared/ existe com 2 arquivos
- [ ] ~96 arquivos TypeScript no total

### Configuração
- [ ] package.json com 84 dependências
- [ ] vite.config.ts com allowedHosts: true
- [ ] drizzle.config.ts configurado
- [ ] tailwind.config.ts configurado
- [ ] tsconfig.json configurado

### Interface
- [ ] Página inicial em português
- [ ] Menu lateral completo (4 itens)
- [ ] Tema escuro aplicado
- [ ] Ícones e componentes carregados
- [ ] Navegação funcionando

### Funcional
- [ ] Todas as páginas acessíveis
- [ ] Console sem erros críticos
- [ ] Build de produção funciona
- [ ] Deploy configurado (autoscale)

### Documentação
- [ ] README.md existe
- [ ] replit.md atualizado
- [ ] SETUP_RAPIDO_REPLIT.md criado
- [ ] ARQUIVOS_CRITICOS.md criado
- [ ] CHECKLIST_POS_IMPORTACAO.md (este arquivo)

---

## 🎯 PRÓXIMOS PASSOS

Após validar tudo acima:

1. **Configurar Pluggy (obrigatório para conectar bancos)**
   - Ir em `/settings`
   - Adicionar PLUGGY_CLIENT_ID
   - Adicionar PLUGGY_CLIENT_SECRET
   - Obter em: https://dashboard.pluggy.ai/

2. **Conectar primeiro banco**
   - Clicar em "Conectar Novo Banco"
   - Escanear QR Code com app do banco
   - Aguardar coleta de dados

3. **Testar funcionalidades**
   - Dashboard com transações
   - Faturas de cartão
   - Upload de anexos
   - Projeções financeiras

4. **Deploy em produção (opcional)**
   - Clicar em "Deploy" ou "Publish" no Replit
   - Aguardar build
   - Testar URL de produção

---

## 📈 MÉTRICAS DE SUCESSO

**Restauração 100% bem-sucedida se:**

✅ Tempo de setup: < 3 minutos  
✅ Créditos gastos: Mínimos (apenas 3 comandos básicos)  
✅ Interface funcionando: Português, tema escuro, navegação  
✅ Banco de dados: 8 tabelas criadas automaticamente  
✅ Deploy: Configurado e pronto para publicar  

---

## 🆘 SUPORTE

**Problemas persistentes?**

1. Verificar SETUP_RAPIDO_REPLIT.md
2. Verificar ARQUIVOS_CRITICOS.md
3. Executar quick-setup.sh
4. Revisar logs do servidor
5. Verificar console do navegador

**Comandos de diagnóstico:**

```bash
# Status geral
npm run check                    # TypeScript check
npm list --depth=0              # Dependências instaladas
ls -la client server shared     # Estrutura de diretórios

# Logs
cat /tmp/logs/*.log             # Últimos logs
```

---

**GARANTIA:** Seguindo este checklist, você terá **restauração 100% funcional** com **mínimo de créditos gastos**!

**Última atualização:** 13 de Outubro de 2025  
**Versão:** 1.0.0
