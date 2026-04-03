import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Filters, Role, ThemeMode, ToastMessage, Transaction, TransactionInput } from '../types';
import { mockTransactions } from '../utils/mockData';
import {
  buildBalanceTrendData,
  buildCategoryBreakdown,
  buildInsights,
  calculateSummary,
  createTransactionId,
  defaultFilters,
  filterTransactions,
  sanitizeTransactionInput,
  sanitizeTransactions
} from '../utils/transactions';

interface FinanceState {
  transactions: Transaction[];
  filters: Filters;
  role: Role;
  theme: ThemeMode;
  notifications: ToastMessage[];
  setRole: (role: Role) => void;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  setFilters: (filters: Partial<Filters>) => void;
  clearFilters: () => void;
  addTransaction: (transaction: TransactionInput) => boolean;
  updateTransaction: (id: string, transaction: TransactionInput) => boolean;
  deleteTransaction: (id: string) => boolean;
  dismissNotification: (id: string) => void;
  getFilteredTransactions: () => Transaction[];
  getSummary: () => ReturnType<typeof calculateSummary>;
  getInsights: () => ReturnType<typeof buildInsights>;
  getBalanceTrendData: () => ReturnType<typeof buildBalanceTrendData>;
  getExpenseCategoryData: () => ReturnType<typeof buildCategoryBreakdown>;
}

const createToast = (title: string, tone: ToastMessage['tone']): ToastMessage => ({
  id: `${tone}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
  title,
  tone
});

const seedTransactions = sanitizeTransactions(mockTransactions);

export const useFinanceStore = create<FinanceState>()(
  persist(
    (set, get) => ({
      transactions: seedTransactions,
      filters: defaultFilters,
      role: 'admin',
      theme: 'light',
      notifications: [],
      setRole: (role) =>
        set((state) => ({
          role,
          notifications: [...state.notifications, createToast(`Switched to ${role} mode`, 'info')]
        })),
      setTheme: (theme) => set({ theme }),
      toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
      setFilters: (filters) =>
        set((state) => ({
          filters: { ...state.filters, ...filters }
        })),
      clearFilters: () => set({ filters: defaultFilters }),
      addTransaction: (transaction) => {
        if (get().role !== 'admin') {
          set((state) => ({
            notifications: [...state.notifications, createToast('Viewer mode cannot add transactions.', 'error')]
          }));
          return false;
        }

        const sanitized = sanitizeTransactionInput(transaction);

        set((state) => ({
          transactions: [{ id: createTransactionId(), ...sanitized }, ...state.transactions],
          notifications: [...state.notifications, createToast('Transaction added successfully.', 'success')]
        }));
        return true;
      },
      updateTransaction: (id, transaction) => {
        if (get().role !== 'admin') {
          set((state) => ({
            notifications: [...state.notifications, createToast('Viewer mode cannot edit transactions.', 'error')]
          }));
          return false;
        }

        const sanitized = sanitizeTransactionInput(transaction);

        set((state) => ({
          transactions: state.transactions.map((item) => (item.id === id ? { ...item, ...sanitized } : item)),
          notifications: [...state.notifications, createToast('Transaction updated.', 'success')]
        }));
        return true;
      },
      deleteTransaction: (id) => {
        if (get().role !== 'admin') {
          set((state) => ({
            notifications: [...state.notifications, createToast('Viewer mode cannot delete transactions.', 'error')]
          }));
          return false;
        }

        set((state) => ({
          transactions: state.transactions.filter((transaction) => transaction.id !== id),
          notifications: [...state.notifications, createToast('Transaction deleted.', 'success')]
        }));
        return true;
      },
      dismissNotification: (id) =>
        set((state) => ({
          notifications: state.notifications.filter((notification) => notification.id !== id)
        })),
      getFilteredTransactions: () => filterTransactions(get().transactions, get().filters),
      getSummary: () => calculateSummary(get().transactions),
      getInsights: () => buildInsights(get().transactions),
      getBalanceTrendData: () => buildBalanceTrendData(get().transactions),
      getExpenseCategoryData: () => buildCategoryBreakdown(get().transactions)
    }),
    {
      name: 'finance-dashboard-store',
      partialize: (state) => ({
        transactions: state.transactions,
        role: state.role,
        theme: state.theme
      })
    }
  )
);
