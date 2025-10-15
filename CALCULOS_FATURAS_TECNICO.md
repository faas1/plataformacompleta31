# 🧮 DOCUMENTAÇÃO TÉCNICA - CÁLCULOS DE FATURAS

## 📊 SISTEMA DE CÁLCULO HÍBRIDO

O sistema combina **faturas reais do Pluggy** com **cálculos inteligentes** para projetar meses futuros.

---

## 1️⃣ FATURAS DO PLUGGY (Bills)

### Endpoint API
```
GET https://api.pluggy.ai/bills?accountId={accountId}
```

### Estrutura de Dados
```typescript
interface PluggyBill {
  id: string;
  dueDate: string;        // Data de vencimento
  closeDate: string;      // Data de fechamento
  totalAmount: number;    // Valor total da fatura
  minimumAmount: number;  // Pagamento mínimo
  status: "PENDING" | "PAID" | "OVERDUE";
  lineItems?: Array<{     // Detalhes das transações
    description: string;
    amount: number;
    date: string;
  }>;
}
```

### Características
- ✅ Faturas **fechadas** (meses anteriores)
- ✅ Valores **reais** do banco
- ✅ Já incluem todas as transações
- ⚠️ **NÃO incluem** mês atual em aberto
- ⚠️ **NÃO incluem** meses futuros

---

## 2️⃣ CÁLCULO DE FATURAS (Mês Atual + Futuros)

### Função: `calculateHybridInvoices()`
**Arquivo:** `server/lib/billing-service.ts`

### Lógica de Cálculo

```typescript
export function calculateHybridInvoices(
  transactions: Transaction[],
  bills: any[]
): HybridInvoice[] {
  
  // 1. AGRUPAR TRANSAÇÕES POR MÊS
  const transactionsByMonth = groupByMonth(transactions);
  
  // 2. PROCESSAR MESES COM BILLS (faturas reais)
  const billInvoices = bills.map(bill => ({
    mesAno: format(parseISO(bill.dueDate), 'yyyy-MM'),
    valor: bill.totalAmount,
    tipo: 'pluggy' as const,
    dueDate: bill.dueDate,
    status: bill.status
  }));
  
  // 3. CALCULAR MESES SEM BILLS (mês atual e futuros)
  const calculatedInvoices = Object.entries(transactionsByMonth)
    .filter(([mesAno]) => !billInvoices.some(b => b.mesAno === mesAno))
    .map(([mesAno, transactions]) => ({
      mesAno,
      valor: calculateMonthTotal(transactions),
      tipo: 'calculado' as const
    }));
  
  // 4. COMBINAR E ORDENAR
  return [...billInvoices, ...calculatedInvoices]
    .sort((a, b) => a.mesAno.localeCompare(b.mesAno));
}
```

### Detecção de Parcelas

```typescript
export function detectInstallment(description: string): InstallmentInfo {
  // Regex: detecta "X/Y" com ou sem espaço antes
  // ✅ Válido: "Produto 9/10", "Produto9/10", "Compra 2/12"
  const installmentRegex = /\s?(\d+)\/(\d+)/;
  const match = description.match(installmentRegex);
  
  if (match) {
    const current = parseInt(match[1], 10);
    const total = parseInt(match[2], 10);
    
    // Validação: total >= current e ambos > 0
    if (total >= current && current > 0 && total > 0) {
      return {
        hasInstallment: true,
        current,
        total,
        remaining: total - current
      };
    }
  }
  
  return {
    hasInstallment: false,
    current: 0,
    total: 0,
    remaining: 0
  };
}
```

### Projeção de Parcelas Futuras

```typescript
export function calculateMonthlyProjections(transactions: Transaction[]): MonthlyProjection[] {
  const projections: MonthlyProjection[] = [];
  
  transactions.forEach(transaction => {
    const installmentInfo = detectInstallment(transaction.description);
    
    if (installmentInfo.hasInstallment && installmentInfo.remaining > 0) {
      const transactionDate = parseISO(transaction.date);
      
      // Projetar parcelas futuras
      for (let i = 1; i <= installmentInfo.remaining; i++) {
        const futureDate = addMonths(transactionDate, i);
        const monthKey = format(futureDate, 'yyyy-MM');
        
        // Adicionar ao total do mês
        const existing = projections.find(p => p.month === monthKey);
        if (existing) {
          existing.totalAmount += transaction.amount;
          existing.installments.push({
            description: transaction.description,
            amount: transaction.amount,
            current: installmentInfo.current + i,
            total: installmentInfo.total
          });
        } else {
          projections.push({
            month: monthKey,
            totalAmount: transaction.amount,
            installments: [{
              description: transaction.description,
              amount: transaction.amount,
              current: installmentInfo.current + i,
              total: installmentInfo.total
            }]
          });
        }
      }
    }
  });
  
  return projections.sort((a, b) => a.month.localeCompare(b.month));
}
```

---

## 3️⃣ NORMALIZAÇÃO DE SINAIS

### IMPORTANTE: Sinais Contextuais da API

A API Pluggy retorna sinais **contextuais**:

```typescript
export function normalizeTransactionSign(transaction: Transaction): number {
  const amount = transaction.amount;
  const accountType = transaction.accountType;
  
  // Para cartão de crédito (CREDIT):
  // - Positivo (+) = despesa (aumenta fatura)
  // - Negativo (-) = pagamento/estorno (diminui fatura)
  // 
  // Para conta corrente/poupança (CHECKING/SAVINGS):
  // - Positivo (+) = entrada de dinheiro (aumenta saldo)
  // - Negativo (-) = saída de dinheiro (diminui saldo)
  //
  // ✅ NUNCA inverter o sinal - ele já representa o impacto correto!
  return amount;
}
```

### Exemplos Práticos

**Cartão de Crédito:**
```typescript
// Compra no cartão
{
  description: "MERCADOLIVRE*PRODUTO 1/10",
  amount: 150.00,          // ✅ POSITIVO = aumenta fatura
  accountType: "CREDIT"
}

// Pagamento da fatura
{
  description: "PGTO FATURA CARTAO",
  amount: -1500.00,        // ✅ NEGATIVO = diminui fatura
  accountType: "CREDIT"
}

// Estorno
{
  description: "ESTORNO COMPRA",
  amount: -150.00,         // ✅ NEGATIVO = diminui fatura
  accountType: "CREDIT"
}
```

**Conta Corrente:**
```typescript
// Recebimento
{
  description: "SALARIO",
  amount: 5000.00,         // ✅ POSITIVO = aumenta saldo
  accountType: "CHECKING"
}

// Pagamento/TED
{
  description: "TED ENVIADA",
  amount: -1000.00,        // ✅ NEGATIVO = diminui saldo
  accountType: "CHECKING"
}
```

---

## 4️⃣ DETECÇÃO DE RECORRÊNCIAS

### Função: `detectRecurringPatterns()`

```typescript
export function detectRecurringPatterns(transactions: Transaction[]): RecurringTransaction[] {
  // 1. Filtrar transações de cartão (despesas)
  const creditTransactions = transactions.filter(
    t => t.accountType === "CREDIT" && t.amount > 0
  );
  
  // 2. Agrupar por descrição base (sem parcelas)
  const descriptionMap = new Map<string, {
    amounts: number[];
    months: string[];
    transactions: Transaction[];
  }>();
  
  creditTransactions.forEach(t => {
    const installmentInfo = detectInstallment(t.description);
    
    // Ignorar parcelas (já são contadas separadamente)
    if (installmentInfo.hasInstallment) return;
    
    const baseDesc = getBaseDescription(t.description);
    const monthKey = format(parseISO(t.date), "yyyy-MM");
    
    if (!descriptionMap.has(baseDesc)) {
      descriptionMap.set(baseDesc, {
        amounts: [],
        months: [],
        transactions: []
      });
    }
    
    const entry = descriptionMap.get(baseDesc)!;
    
    // Adicionar se ainda não tem transação neste mês
    if (!entry.months.includes(monthKey)) {
      entry.amounts.push(t.amount);
      entry.months.push(monthKey);
      entry.transactions.push(t);
    }
  });
  
  // 3. Identificar recorrências (≥3 meses)
  const recurring: RecurringTransaction[] = [];
  
  descriptionMap.forEach((data, description) => {
    // ✅ Aceita se apareceu em ≥3 meses (não precisa ser consecutivo)
    if (data.months.length >= 3) {
      // Verificar se valores são similares (±5% tolerância)
      const avgAmount = data.amounts.reduce((a, b) => a + b, 0) / data.amounts.length;
      const allSimilar = data.amounts.every(
        amount => areAmountsSimilar(amount, avgAmount, 0.05)
      );
      
      if (allSimilar) {
        recurring.push({
          description,
          averageAmount: avgAmount,
          frequency: data.months.length,
          lastDate: data.transactions[data.transactions.length - 1].date,
          category: data.transactions[0].category
        });
      }
    }
  });
  
  return recurring;
}

function areAmountsSimilar(amount1: number, amount2: number, tolerance: number = 0.05): boolean {
  const diff = Math.abs(amount1 - amount2);
  const avg = (Math.abs(amount1) + Math.abs(amount2)) / 2;
  return diff <= avg * tolerance;
}
```

### Critérios de Recorrência

✅ **Considerado Recorrente quando:**
- Aparece em ≥3 meses (podem ter "buracos")
- Valores similares (tolerância de ±5%)
- Mesma descrição base

❌ **NÃO é Recorrente:**
- Parcelas (X/Y) → Tratadas separadamente
- Aparece < 3 meses
- Valores muito variados (>5% diferença)

### Exemplos

**✅ Recorrente:**
```
Netflix - R$ 39,90 (Jan, Fev, Mar, Abr)
→ 4 meses, valores iguais
```

**✅ Recorrente com "buracos":**
```
Academia - R$ 150,00 (Jan, Mar, Mai)
→ 3 meses (válido mesmo pulando fevereiro e abril)
```

**❌ NÃO Recorrente:**
```
Netflix - R$ 39,90 (Jan, Fev)
→ Apenas 2 meses (precisa ≥3)
```

---

## 5️⃣ FLUXO COMPLETO DE CÁLCULO

```
1. BUSCAR DADOS DO PLUGGY
   ├─ Bills (faturas fechadas)
   └─ Transactions (todas as transações)

2. PROCESSAR TRANSAÇÕES
   ├─ Normalizar sinais (manter contextuais)
   ├─ Detectar parcelas (X/Y)
   └─ Agrupar por mês

3. CALCULAR FATURAS HÍBRIDAS
   ├─ Usar Bills para meses fechados
   └─ Calcular mês atual e futuros

4. PROJETAR PARCELAS FUTURAS
   ├─ Para cada parcela X/Y
   ├─ Calcular parcelas restantes
   └─ Adicionar aos meses futuros

5. DETECTAR RECORRÊNCIAS
   ├─ Agrupar por descrição (sem parcelas)
   ├─ Identificar ≥3 meses
   └─ Verificar similaridade de valores

6. CONSOLIDAR RESULTADOS
   ├─ Combinar todas as fontes
   ├─ Ordenar por mês
   └─ Retornar para frontend
```

---

## 6️⃣ VALIDAÇÃO E TESTES

### Cenários de Teste

**1. Fatura Fechada (do Pluggy)**
```typescript
// Input
bills = [{
  dueDate: "2025-10-15",
  totalAmount: 2450.30
}]

// Output
{
  mesAno: "2025-10",
  valor: 2450.30,
  tipo: "pluggy"
}
```

**2. Mês Atual (calculado)**
```typescript
// Input
transactions = [
  { date: "2025-11-05", amount: 150.00, accountType: "CREDIT" },
  { date: "2025-11-10", amount: 200.00, accountType: "CREDIT" },
  { date: "2025-11-15", amount: -50.00, accountType: "CREDIT" } // Estorno
]

// Output
{
  mesAno: "2025-11",
  valor: 300.00, // 150 + 200 - 50
  tipo: "calculado"
}
```

**3. Parcela Futura**
```typescript
// Input
transaction = {
  description: "MERCADOLIVRE*PROD 2/10",
  date: "2025-11-01",
  amount: 150.00
}

// Output (8 parcelas futuras)
[
  { month: "2025-12", amount: 150.00, installment: "3/10" },
  { month: "2026-01", amount: 150.00, installment: "4/10" },
  // ... até 10/10
]
```

**4. Recorrência**
```typescript
// Input (3+ meses)
transactions = [
  { description: "NETFLIX", date: "2025-08-01", amount: 39.90 },
  { description: "NETFLIX", date: "2025-09-01", amount: 39.90 },
  { description: "NETFLIX", date: "2025-10-01", amount: 39.90 }
]

// Output
{
  description: "NETFLIX",
  averageAmount: 39.90,
  frequency: 3,
  isRecurring: true
}
```

---

## 7️⃣ GARANTIAS MATEMÁTICAS

### ✅ Invariantes

1. **Conservação de Valor:**
   ```
   Total Fatura = Σ(transações positivas) - Σ(transações negativas)
   ```

2. **Parcelas:**
   ```
   Total Parcelas = valor_parcela × (total - current + 1)
   ```

3. **Recorrências:**
   ```
   Valor Médio = Σ(valores) / quantidade_meses
   Tolerância = ±5% do valor médio
   ```

4. **Sinais:**
   ```
   Cartão (CREDIT):
     + = despesa (aumenta fatura)
     - = pagamento/estorno (diminui fatura)
   
   Conta (CHECKING/SAVINGS):
     + = entrada (aumenta saldo)
     - = saída (diminui saldo)
   ```

---

## 📈 PERFORMANCE E LIMITES

### Limites de Paginação
- **Faturas:** 100 por página (sem limite de páginas)
- **Transações:** 500 por página (limite 20 páginas = 10.000 max)

### Complexidade
- **Detecção de Parcelas:** O(n) onde n = transações
- **Recorrências:** O(n) onde n = transações
- **Projeções:** O(n × m) onde n = parcelas, m = meses futuros

### Cache
- **Memória:** 5 minutos
- **PostgreSQL:** Persistente
- **Isolado por:** itemId (banco)

---

**✅ Com esta documentação técnica, os cálculos estão 100% documentados e garantidos!**
