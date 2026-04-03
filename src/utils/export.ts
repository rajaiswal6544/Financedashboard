import { Transaction } from '../types';

export const downloadTransactionsCsv = (transactions: Transaction[]) => {
  const header = ['ID', 'Date', 'Amount', 'Category', 'Type', 'Note'];
  const rows = transactions.map((transaction) => [
    transaction.id,
    transaction.date,
    transaction.amount.toString(),
    `"${transaction.category.replace(/"/g, '""')}"`,
    transaction.type,
    `"${(transaction.note || '').replace(/"/g, '""')}"`
  ]);

  const csvContent = [header, ...rows].map((row) => row.join(',')).join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');

  anchor.href = url;
  anchor.download = 'transactions-export.csv';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
};
