export type TransactionType = 'income' | 'expense';

export type Role = 'viewer' | 'admin';

export type ThemeMode = 'light' | 'dark';

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  category: string;
  type: TransactionType;
  note?: string;
}

export interface TransactionInput {
  date: string;
  amount: number;
  category: string;
  type: TransactionType;
  note?: string;
}

export interface Filters {
  search: string;
  type: 'all' | TransactionType;
  dateFrom: string;
  dateTo: string;
  sortBy: 'date' | 'amount';
  sortDirection: 'asc' | 'desc';
}

export interface SummaryData {
  totalBalance: number;
  totalIncome: number;
  totalExpenses: number;
}

export interface Insight {
  label: string;
  value: string;
  tone: 'neutral' | 'positive' | 'negative';
  helper: string;
}

export interface BalanceTrendPoint {
  label: string;
  balance: number;
  income: number;
  expenses: number;
}

export interface CategoryBreakdownPoint {
  category: string;
  amount: number;
  share: number;
}

export interface ToastMessage {
  id: string;
  title: string;
  tone: 'success' | 'error' | 'info';
}
