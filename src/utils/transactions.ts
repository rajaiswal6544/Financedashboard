import {
  BalanceTrendPoint,
  CategoryBreakdownPoint,
  Filters,
  Insight,
  SummaryData,
  Transaction,
  TransactionInput
} from '../types';
import { formatCompactCurrency, formatCurrency, formatPercent } from './formatters';

export const defaultFilters: Filters = {
  search: '',
  type: 'all',
  dateFrom: '',
  dateTo: '',
  sortBy: 'date',
  sortDirection: 'desc'
};

const isValidTransactionType = (value: unknown): value is Transaction['type'] =>
  value === 'income' || value === 'expense';

const normalizeCategory = (category: string | undefined) => {
  const trimmed = category?.trim();
  return trimmed ? trimmed : 'Uncategorized';
};

const normalizeDate = (date: string | undefined) => {
  const parsed = date ? new Date(date) : new Date('');
  return Number.isNaN(parsed.getTime()) ? new Date().toISOString().slice(0, 10) : parsed.toISOString().slice(0, 10);
};

export const createTransactionId = () =>
  `txn-${Math.random().toString(36).slice(2, 10)}-${Date.now().toString(36)}`;

export const sanitizeTransactions = (transactions: Transaction[]) => {
  const seenIds = new Map<string, number>();

  return transactions.reduce<Transaction[]>((cleaned, transaction, index) => {
    const amount = Number(transaction.amount);

    if (!Number.isFinite(amount) || amount <= 0 || !isValidTransactionType(transaction.type)) {
      return cleaned;
    }

    const rawId = transaction.id?.trim() || `transaction-${index + 1}`;
    const duplicateCount = seenIds.get(rawId) ?? 0;
    seenIds.set(rawId, duplicateCount + 1);

    cleaned.push({
      id: duplicateCount === 0 ? rawId : `${rawId}-${duplicateCount + 1}`,
      date: normalizeDate(transaction.date),
      amount,
      category: normalizeCategory(transaction.category),
      type: transaction.type,
      note: transaction.note?.trim() || ''
    });

    return cleaned;
  }, []);
};

export const sanitizeTransactionInput = (input: TransactionInput): TransactionInput => ({
  date: normalizeDate(input.date),
  amount: Number(input.amount),
  category: normalizeCategory(input.category),
  type: input.type,
  note: input.note?.trim() || ''
});

export const filterTransactions = (transactions: Transaction[], filters: Filters) => {
  const searchTerm = filters.search.trim().toLowerCase();

  return [...transactions]
    .filter((transaction) => {
      const inSearch =
        !searchTerm ||
        transaction.category.toLowerCase().includes(searchTerm) ||
        transaction.amount.toString().includes(searchTerm);
      const inType = filters.type === 'all' || transaction.type === filters.type;
      const inDateFrom = !filters.dateFrom || transaction.date >= filters.dateFrom;
      const inDateTo = !filters.dateTo || transaction.date <= filters.dateTo;
      return inSearch && inType && inDateFrom && inDateTo;
    })
    .sort((left, right) => {
      const direction = filters.sortDirection === 'asc' ? 1 : -1;

      if (filters.sortBy === 'amount') {
        return (left.amount - right.amount) * direction;
      }

      return (new Date(left.date).getTime() - new Date(right.date).getTime()) * direction;
    });
};

export const calculateSummary = (transactions: Transaction[]): SummaryData => {
  const totalIncome = transactions
    .filter((transaction) => transaction.type === 'income')
    .reduce((sum, transaction) => sum + transaction.amount, 0);
  const totalExpenses = transactions
    .filter((transaction) => transaction.type === 'expense')
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  return {
    totalBalance: totalIncome - totalExpenses,
    totalIncome,
    totalExpenses
  };
};

export const buildBalanceTrendData = (transactions: Transaction[]): BalanceTrendPoint[] => {
  const monthly = new Map<string, { income: number; expenses: number }>();

  transactions.forEach((transaction) => {
    const monthKey = transaction.date.slice(0, 7);
    const current = monthly.get(monthKey) ?? { income: 0, expenses: 0 };

    if (transaction.type === 'income') {
      current.income += transaction.amount;
    } else {
      current.expenses += transaction.amount;
    }

    monthly.set(monthKey, current);
  });

  let runningBalance = 0;

  return [...monthly.entries()]
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([month, values]) => {
      runningBalance += values.income - values.expenses;
      return {
        label: new Date(`${month}-01`).toLocaleDateString('en-IN', { month: 'short', year: '2-digit' }),
        balance: runningBalance,
        income: values.income,
        expenses: values.expenses
      };
    });
};

export const buildCategoryBreakdown = (transactions: Transaction[]): CategoryBreakdownPoint[] => {
  const expenses = transactions.filter((transaction) => transaction.type === 'expense');
  const total = expenses.reduce((sum, transaction) => sum + transaction.amount, 0);

  if (total === 0) {
    return [];
  }

  const categoryTotals = expenses.reduce<Map<string, number>>((map, transaction) => {
    map.set(transaction.category, (map.get(transaction.category) ?? 0) + transaction.amount);
    return map;
  }, new Map());

  return [...categoryTotals.entries()]
    .map(([category, amount]) => ({
      category,
      amount,
      share: amount / total
    }))
    .sort((left, right) => right.amount - left.amount);
};

const getMonthlyTotals = (transactions: Transaction[], monthKey: string) =>
  transactions.reduce(
    (accumulator, transaction) => {
      if (!transaction.date.startsWith(monthKey)) {
        return accumulator;
      }

      if (transaction.type === 'income') {
        accumulator.income += transaction.amount;
      } else {
        accumulator.expenses += transaction.amount;
      }

      return accumulator;
    },
    { income: 0, expenses: 0 }
  );

export const buildInsights = (transactions: Transaction[]): Insight[] => {
  if (transactions.length === 0) {
    return [
      {
        label: 'Highest spending category',
        value: 'No data yet',
        tone: 'neutral',
        helper: 'Add transactions to unlock category insights.'
      },
      {
        label: 'Monthly comparison',
        value: 'No comparison',
        tone: 'neutral',
        helper: 'We need at least one month of activity first.'
      },
      {
        label: 'Total savings',
        value: formatCurrency(0),
        tone: 'neutral',
        helper: 'Savings will appear once transactions are recorded.'
      }
    ];
  }

  const summary = calculateSummary(transactions);
  const breakdown = buildCategoryBreakdown(transactions);
  const highestCategory = breakdown[0];

  const latestMonth = [...transactions].sort((a, b) => b.date.localeCompare(a.date))[0].date.slice(0, 7);
  const [year, month] = latestMonth.split('-').map(Number);
  const previousMonthDate = new Date(year, month - 2, 1);
  const previousMonthKey = `${previousMonthDate.getFullYear()}-${String(previousMonthDate.getMonth() + 1).padStart(2, '0')}`;
  const currentMonthTotals = getMonthlyTotals(transactions, latestMonth);
  const previousMonthTotals = getMonthlyTotals(transactions, previousMonthKey);
  const currentNet = currentMonthTotals.income - currentMonthTotals.expenses;
  const previousNet = previousMonthTotals.income - previousMonthTotals.expenses;
  const comparisonDelta = currentNet - previousNet;

  return [
    {
      label: 'Highest spending category',
      value: highestCategory ? highestCategory.category : 'No expenses yet',
      tone: highestCategory ? 'negative' : 'neutral',
      helper: highestCategory
        ? `${formatCompactCurrency(highestCategory.amount)} spent (${formatPercent(highestCategory.share)})`
        : 'You have only income transactions right now.'
    },
    {
      label: 'Monthly comparison',
      value: previousMonthTotals.income === 0 && previousMonthTotals.expenses === 0 ? 'No previous month data' : formatCurrency(comparisonDelta),
      tone: comparisonDelta >= 0 ? 'positive' : 'negative',
      helper:
        previousMonthTotals.income === 0 && previousMonthTotals.expenses === 0
          ? 'We compare once a previous month exists.'
          : `Net moved from ${formatCurrency(previousNet)} to ${formatCurrency(currentNet)}.`
    },
    {
      label: 'Total savings',
      value: formatCurrency(summary.totalBalance),
      tone: summary.totalBalance >= 0 ? 'positive' : 'negative',
      helper:
        summary.totalExpenses === 0
          ? 'All recorded transactions are income right now.'
          : `Income ${formatCurrency(summary.totalIncome)} vs expenses ${formatCurrency(summary.totalExpenses)}.`
    }
  ];
};
