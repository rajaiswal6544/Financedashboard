import { Transaction } from '../types';

export const mockTransactions: Transaction[] = [
  { id: 'txn-1', date: '2026-01-03', amount: 120000, category: 'Salary', type: 'income', note: 'Monthly payroll' },
  { id: 'txn-2', date: '2026-01-07', amount: 8500, category: 'Rent', type: 'expense', note: 'Studio apartment' },
  { id: 'txn-3', date: '2026-01-11', amount: 2450, category: 'Groceries', type: 'expense' },
  { id: 'txn-4', date: '2026-01-14', amount: 1600, category: 'Transport', type: 'expense' },
  { id: 'txn-5', date: '2026-01-20', amount: 7000, category: 'Freelance Design Retainer', type: 'income' },
  { id: 'txn-6', date: '2026-02-02', amount: 120000, category: 'Salary', type: 'income' },
  { id: 'txn-7', date: '2026-02-05', amount: 8650, category: 'Rent', type: 'expense' },
  { id: 'txn-8', date: '2026-02-09', amount: 5500, category: 'Dining & Social Evenings With Very Long Category Name For Overflow Testing', type: 'expense' },
  { id: 'txn-9', date: '2026-02-14', amount: 12000, category: 'Performance Bonus', type: 'income' },
  { id: 'txn-10', date: '2026-02-18', amount: 3250, category: 'Utilities', type: 'expense' },
  { id: 'txn-11', date: '2026-03-02', amount: 120000, category: 'Salary', type: 'income' },
  { id: 'txn-12', date: '2026-03-04', amount: 8900, category: 'Rent', type: 'expense' },
  { id: 'txn-13', date: '2026-03-08', amount: 4800, category: 'Healthcare', type: 'expense' },
  { id: 'txn-14', date: '2026-03-13', amount: 18000, category: 'Stocks Dividend', type: 'income' },
  { id: 'txn-15', date: '2026-03-19', amount: 11800, category: 'Travel', type: 'expense' },
  { id: 'txn-1', date: '2026-03-28', amount: 2100, category: '', type: 'expense' }
];
