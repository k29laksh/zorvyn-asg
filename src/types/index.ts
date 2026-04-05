export type TransactionType = 'income' | 'expense';

export type Category =
  | 'Salary'
  | 'Freelance'
  | 'Investment'
  | 'Food & Dining'
  | 'Shopping'
  | 'Transportation'
  | 'Entertainment'
  | 'Bills & Utilities'
  | 'Healthcare'
  | 'Education'
  | 'Travel'
  | 'Other';

export type Role = 'viewer' | 'admin';

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: TransactionType;
  category: Category;
}

export type SortField = 'date' | 'amount' | 'category';
export type SortOrder = 'asc' | 'desc';

export interface Filters {
  search: string;
  type: TransactionType | 'all';
  category: Category | 'all';
  dateRange: { start: string; end: string } | null;
  sortField: SortField;
  sortOrder: SortOrder;
}

export interface Insight {
  title: string;
  value: string;
  description: string;
  icon: string;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
}
