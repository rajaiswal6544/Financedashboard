import { useFinanceStore } from '../store/useFinanceStore';

export const useTransactions = () => useFinanceStore((state) => state.transactions);
export const useFilters = () => useFinanceStore((state) => state.filters);
export const useRole = () => useFinanceStore((state) => state.role);
export const useTheme = () => useFinanceStore((state) => state.theme);
