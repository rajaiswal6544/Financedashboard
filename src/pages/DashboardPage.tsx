import { useMemo, useState } from 'react';
import { Header } from '../components/Header';
import { InsightsPanel } from '../components/InsightsPanel';
import { OverviewCharts } from '../components/OverviewCharts';
import { SectionCard } from '../components/SectionCard';
import { SkeletonBlock } from '../components/SkeletonBlock';
import { SummaryCard } from '../components/SummaryCard';
import { ToastViewport } from '../components/ToastViewport';
import { TransactionFormModal } from '../components/TransactionFormModal';
import { TransactionTable } from '../components/TransactionTable';
import { TransactionsToolbar } from '../components/TransactionsToolbar';
import { useFilters, useRole, useTheme, useTransactions } from '../hooks/useFinanceSelectors';
import { useInitialLoader } from '../hooks/useInitialLoader';
import { useFinanceStore } from '../store/useFinanceStore';
import { Transaction, TransactionInput } from '../types';
import { downloadTransactionsCsv } from '../utils/export';
import {
  buildBalanceTrendData,
  buildCategoryBreakdown,
  buildInsights,
  calculateSummary,
  filterTransactions
} from '../utils/transactions';

export const DashboardPage = () => {
  const isLoading = useInitialLoader();
  const allTransactions = useTransactions();
  const filters = useFilters();
  const role = useRole();
  const theme = useTheme();

  const setRole = useFinanceStore((state) => state.setRole);
  const toggleTheme = useFinanceStore((state) => state.toggleTheme);
  const setFilters = useFinanceStore((state) => state.setFilters);
  const clearFilters = useFinanceStore((state) => state.clearFilters);
  const addTransaction = useFinanceStore((state) => state.addTransaction);
  const updateTransaction = useFinanceStore((state) => state.updateTransaction);
  const deleteTransaction = useFinanceStore((state) => state.deleteTransaction);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const hasInvalidDateRange = Boolean(filters.dateFrom && filters.dateTo && filters.dateFrom > filters.dateTo);

  const summary = useMemo(() => calculateSummary(allTransactions), [allTransactions]);
  const balanceTrendData = useMemo(() => buildBalanceTrendData(allTransactions), [allTransactions]);
  const categoryBreakdown = useMemo(() => buildCategoryBreakdown(allTransactions), [allTransactions]);
  const insights = useMemo(() => buildInsights(allTransactions), [allTransactions]);
  const transactions = useMemo(() => filterTransactions(allTransactions, filters), [allTransactions, filters]);

  const totals = useMemo(
    () => [
      { title: 'Total Balance', value: summary.totalBalance, tone: 'balance' as const },
      { title: 'Total Income', value: summary.totalIncome, tone: 'income' as const },
      { title: 'Total Expenses', value: summary.totalExpenses, tone: 'expense' as const }
    ],
    [summary]
  );

  const openCreateModal = () => {
    setEditingTransaction(null);
    setIsModalOpen(true);
  };

  const openEditModal = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  };

  const handleSubmit = (value: TransactionInput) => {
    const success = editingTransaction ? updateTransaction(editingTransaction.id, value) : addTransaction(value);

    if (success) {
      setIsModalOpen(false);
      setEditingTransaction(null);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="space-y-6">
        <Header
          role={role}
          theme={theme}
          onRoleChange={setRole}
          onThemeToggle={toggleTheme}
          onAddTransaction={openCreateModal}
          onExport={() => downloadTransactionsCsv(transactions)}
        />

        {isLoading ? (
          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-3">
              <SkeletonBlock className="h-40" />
              <SkeletonBlock className="h-40" />
              <SkeletonBlock className="h-40" />
            </div>
            <div className="grid gap-6 xl:grid-cols-[1.7fr_1fr]">
              <SkeletonBlock className="h-[380px]" />
              <SkeletonBlock className="h-[380px]" />
            </div>
            <SkeletonBlock className="h-[240px]" />
          </div>
        ) : (
          <>
            <div className="grid gap-4 md:grid-cols-3">
              {totals.map((card) => (
                <SummaryCard key={card.title} title={card.title} value={card.value} tone={card.tone} />
              ))}
            </div>

            <OverviewCharts balanceTrendData={balanceTrendData} categoryBreakdown={categoryBreakdown} />
            <InsightsPanel insights={insights} />

            <SectionCard
              title="Transactions"
              subtitle="Search, filter, and sort your latest activity."
              action={
                <div className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:bg-slate-800 dark:text-slate-300">
                  {transactions.length} result{transactions.length === 1 ? '' : 's'}
                </div>
              }
            >
              <div className="space-y-5">
                <TransactionsToolbar filters={filters} onChange={setFilters} onClear={clearFilters} hasInvalidDateRange={hasInvalidDateRange} />
                <TransactionTable transactions={transactions} role={role} onEdit={openEditModal} onDelete={deleteTransaction} />
              </div>
            </SectionCard>
          </>
        )}
      </div>

      <TransactionFormModal
        isOpen={isModalOpen}
        role={role}
        initialValue={editingTransaction}
        onClose={() => {
          setIsModalOpen(false);
          setEditingTransaction(null);
        }}
        onSubmit={handleSubmit}
      />
      <ToastViewport />
    </div>
  );
};
