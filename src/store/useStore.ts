'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Transaction, Role, Filters, TransactionType, Category } from '@/types';
import { mockTransactions } from '@/data/mockData';

interface StoreState {
  // Data
  transactions: Transaction[];
  
  // Role
  role: Role;
  setRole: (role: Role) => void;

  // Dark mode
  darkMode: boolean;
  toggleDarkMode: () => void;

  // Sidebar
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;

  // Active section
  activeSection: 'dashboard' | 'transactions' | 'insights';
  setActiveSection: (section: 'dashboard' | 'transactions' | 'insights') => void;

  // Filters
  filters: Filters;
  setSearchFilter: (search: string) => void;
  setTypeFilter: (type: TransactionType | 'all') => void;
  setCategoryFilter: (category: Category | 'all') => void;
  setSortField: (field: Filters['sortField']) => void;
  setSortOrder: (order: Filters['sortOrder']) => void;
  resetFilters: () => void;

  // Transaction CRUD (admin)
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  updateTransaction: (id: string, transaction: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;

  // Edit modal
  editingTransaction: Transaction | null;
  setEditingTransaction: (transaction: Transaction | null) => void;
  showAddForm: boolean;
  setShowAddForm: (show: boolean) => void;

  // Computed
  getFilteredTransactions: () => Transaction[];
  getTotalBalance: () => number;
  getTotalIncome: () => number;
  getTotalExpenses: () => number;
}

const defaultFilters: Filters = {
  search: '',
  type: 'all',
  category: 'all',
  dateRange: null,
  sortField: 'date',
  sortOrder: 'desc',
};

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      transactions: mockTransactions,
      
      role: 'admin',
      setRole: (role) => set({ role }),

      darkMode: true,
      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),

      sidebarOpen: true,
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      setSidebarOpen: (open) => set({ sidebarOpen: open }),

      activeSection: 'dashboard',
      setActiveSection: (section) => set({ activeSection: section }),

      filters: defaultFilters,
      setSearchFilter: (search) => set((state) => ({ filters: { ...state.filters, search } })),
      setTypeFilter: (type) => set((state) => ({ filters: { ...state.filters, type } })),
      setCategoryFilter: (category) => set((state) => ({ filters: { ...state.filters, category } })),
      setSortField: (sortField) => set((state) => ({ filters: { ...state.filters, sortField } })),
      setSortOrder: (sortOrder) => set((state) => ({ filters: { ...state.filters, sortOrder } })),
      resetFilters: () => set({ filters: defaultFilters }),

      addTransaction: (transaction) =>
        set((state) => ({
          transactions: [
            ...state.transactions,
            { ...transaction, id: `tx-${Date.now()}-${Math.random().toString(36).slice(2, 7)}` },
          ],
        })),

      updateTransaction: (id, updates) =>
        set((state) => ({
          transactions: state.transactions.map((t) =>
            t.id === id ? { ...t, ...updates } : t
          ),
        })),

      deleteTransaction: (id) =>
        set((state) => ({
          transactions: state.transactions.filter((t) => t.id !== id),
        })),

      editingTransaction: null,
      setEditingTransaction: (transaction) => set({ editingTransaction: transaction }),
      showAddForm: false,
      setShowAddForm: (show) => set({ showAddForm: show }),

      getFilteredTransactions: () => {
        const { transactions, filters } = get();
        let filtered = [...transactions];

        // Search
        if (filters.search) {
          const q = filters.search.toLowerCase();
          filtered = filtered.filter(
            (t) =>
              t.description.toLowerCase().includes(q) ||
              t.category.toLowerCase().includes(q) ||
              t.amount.toString().includes(q)
          );
        }

        // Type filter
        if (filters.type !== 'all') {
          filtered = filtered.filter((t) => t.type === filters.type);
        }

        // Category filter
        if (filters.category !== 'all') {
          filtered = filtered.filter((t) => t.category === filters.category);
        }

        // Sort
        filtered.sort((a, b) => {
          let cmp = 0;
          if (filters.sortField === 'date') {
            cmp = new Date(a.date).getTime() - new Date(b.date).getTime();
          } else if (filters.sortField === 'amount') {
            cmp = a.amount - b.amount;
          } else if (filters.sortField === 'category') {
            cmp = a.category.localeCompare(b.category);
          }
          return filters.sortOrder === 'asc' ? cmp : -cmp;
        });

        return filtered;
      },

      getTotalBalance: () => {
        const { transactions } = get();
        return transactions.reduce((acc, t) => {
          return t.type === 'income' ? acc + t.amount : acc - t.amount;
        }, 0);
      },

      getTotalIncome: () => {
        const { transactions } = get();
        return transactions
          .filter((t) => t.type === 'income')
          .reduce((acc, t) => acc + t.amount, 0);
      },

      getTotalExpenses: () => {
        const { transactions } = get();
        return transactions
          .filter((t) => t.type === 'expense')
          .reduce((acc, t) => acc + t.amount, 0);
      },
    }),
    {
      name: 'finance-dashboard-storage',
      partialize: (state) => ({
        transactions: state.transactions,
        role: state.role,
        darkMode: state.darkMode,
        activeSection: state.activeSection,
      }),
    }
  )
);
