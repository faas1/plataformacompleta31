# ⚠️ AVISOS IMPORTANTES - LEIA ANTES DE MODIFICAR CÓDIGO

## 🚨 Regra #1: NUNCA remover código de salvamento no banco de dados

### Arquivos com código CRÍTICO marcado:

#### 1. `client/src/components/CustomPluggyConnect.tsx`
**Localização:** Função `handlePluggySuccess` (linhas ~54-86)  
**O que faz:** Salva item no banco após conexão bem-sucedida  
**⚠️ NÃO REMOVER:** Bloco `await fetch('/api/items', {...})`

#### 2. `client/src/components/PluggyModal.tsx`
**Localização:** Função `handlePluggySuccess` (linhas ~47-81)  
**O que faz:** Padrão de referência para handlers Pluggy  
**⚠️ NÃO REMOVER:** Bloco `await fetch('/api/items', {...})`

#### 3. `server/routes.ts`
**Localização:** Endpoints de persistência (linhas ~56-350)  
**O que faz:** Gerencia items no banco PostgreSQL  
**⚠️ NÃO REMOVER:** 
- `POST /api/items` (linha ~63)
- `GET /api/pluggy/all-items` (linha ~123)
- `POST /api/sync-items` (linha ~273)

---

## 🔴 O QUE ACONTECE SE REMOVER:

### Sintoma:
- ✅ Usuário conecta banco → Sucesso
- ❌ Dashboard fica vazio
- ❌ Dados não aparecem
- ❌ Nenhum erro visível

### Causa:
Item não é salvo no banco de dados PostgreSQL

### Consequência:
Dashboard não consegue listar os bancos conectados porque:
1. Pluggy removeu o endpoint `GET /items` 
2. Sistema precisa buscar do banco local
3. Se não salvar, banco fica vazio
4. Dashboard não tem dados para mostrar

---

## ✅ PADRÃO OBRIGATÓRIO para handlers Pluggy:

```typescript
// ⚠️ SEMPRE usar este padrão em handlers onSuccess do Pluggy
const handlePluggySuccess = async (itemData: any) => {
  console.log('Conexão estabelecida com sucesso:', itemData);
  
  // ⚠️ CRÍTICO: Salvar no banco de dados
  const item = itemData.item;
  if (item?.id) {
    try {
      await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: item.id,
          connectorId: item.connector?.id || 0,
          connectorName: item.connector?.name || 'Banco',
          status: item.status || 'UPDATED',
          executionStatus: item.executionStatus || 'SUCCESS',
        }),
      });
      console.log(`✅ Item ${item.id}... salvo no banco`);
    } catch (error) {
      console.error('Erro ao salvar item:', error);
    }
  }
  
  // Depois pode fazer o que quiser (callbacks, navegação, etc.)
  onSuccess();
};
```

---

## 📚 Documentação Relacionada:

1. **`PROBLEMA_PLUGGY_RESOLVIDO.md`**  
   → Problema completo + investigação + solução

2. **`SETUP_REPLIT.md`**  
   → Setup inicial do projeto

3. **`replit.md`**  
   → Histórico e arquitetura

---

## 🔍 Como Verificar se Está Funcionando:

### 1. Após conectar um banco, verificar logs:
```
✅ Item abc12345... salvo no banco de dados
```

### 2. Verificar banco de dados:
```sql
SELECT * FROM pluggy_items;
```
Deve retornar pelo menos 1 linha.

### 3. Verificar endpoint:
```bash
curl http://localhost:5000/api/pluggy/all-items
```
Deve retornar array com items, não vazio `[]`.

---

## ⚡ Checklist Antes de Modificar:

- [ ] Li `PROBLEMA_PLUGGY_RESOLVIDO.md`
- [ ] Entendi que Pluggy removeu `GET /items`
- [ ] Entendi que precisamos salvar localmente
- [ ] Vi os comentários `⚠️ CRÍTICO` nos arquivos
- [ ] Não vou remover código de salvamento no banco
- [ ] Vou adicionar logs para debug

---

## 🆘 Se Algo Der Errado:

1. **Dashboard vazio após conectar banco:**
   - Verificar se `handlePluggySuccess` está salvando no banco
   - Ver logs: deve aparecer "✅ Item ... salvo no banco"
   - Verificar PostgreSQL: `SELECT * FROM pluggy_items;`

2. **Solução rápida:**
   ```bash
   # Importar item manualmente
   curl -X POST http://localhost:5000/api/pluggy/import-item \
     -H "Content-Type: application/json" \
     -d '{"itemId": "ITEM_ID_DO_PLUGGY"}'
   ```

3. **Restaurar código:**
   - Ver `PROBLEMA_PLUGGY_RESOLVIDO.md` para código correto
   - Copiar padrão de `PluggyModal.tsx`

---

**Última atualização:** 09 de Outubro de 2025  
**Status:** ✅ Problema resolvido e documentado  
**Autor:** Replit Agent
