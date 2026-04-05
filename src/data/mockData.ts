import { Transaction } from '@/types';

export const mockTransactions: Transaction[] = [
  // January 2026
  { id: '1', date: '2026-01-05', description: 'Monthly Salary', amount: 5200, type: 'income', category: 'Salary' },
  { id: '2', date: '2026-01-07', description: 'Grocery Shopping', amount: 156.40, type: 'expense', category: 'Food & Dining' },
  { id: '3', date: '2026-01-10', description: 'Electric Bill', amount: 89.99, type: 'expense', category: 'Bills & Utilities' },
  { id: '4', date: '2026-01-12', description: 'Freelance Web Project', amount: 1200, type: 'income', category: 'Freelance' },
  { id: '5', date: '2026-01-14', description: 'Netflix Subscription', amount: 15.99, type: 'expense', category: 'Entertainment' },
  { id: '6', date: '2026-01-16', description: 'Uber Rides', amount: 42.50, type: 'expense', category: 'Transportation' },
  { id: '7', date: '2026-01-18', description: 'New Running Shoes', amount: 129.99, type: 'expense', category: 'Shopping' },
  { id: '8', date: '2026-01-20', description: 'Stock Dividends', amount: 340, type: 'income', category: 'Investment' },
  { id: '9', date: '2026-01-22', description: 'Dentist Visit', amount: 200, type: 'expense', category: 'Healthcare' },
  { id: '10', date: '2026-01-25', description: 'Online Course - React', amount: 49.99, type: 'expense', category: 'Education' },

  // February 2026
  { id: '11', date: '2026-02-05', description: 'Monthly Salary', amount: 5200, type: 'income', category: 'Salary' },
  { id: '12', date: '2026-02-06', description: 'Restaurant Dinner', amount: 87.30, type: 'expense', category: 'Food & Dining' },
  { id: '13', date: '2026-02-09', description: 'Internet Bill', amount: 59.99, type: 'expense', category: 'Bills & Utilities' },
  { id: '14', date: '2026-02-11', description: 'Freelance Logo Design', amount: 800, type: 'income', category: 'Freelance' },
  { id: '15', date: '2026-02-13', description: 'Movie Tickets', amount: 32, type: 'expense', category: 'Entertainment' },
  { id: '16', date: '2026-02-15', description: 'Gas Station', amount: 55.80, type: 'expense', category: 'Transportation' },
  { id: '17', date: '2026-02-17', description: 'Winter Jacket', amount: 199.99, type: 'expense', category: 'Shopping' },
  { id: '18', date: '2026-02-19', description: 'Mutual Fund Returns', amount: 420, type: 'income', category: 'Investment' },
  { id: '19', date: '2026-02-22', description: 'Pharmacy', amount: 34.50, type: 'expense', category: 'Healthcare' },
  { id: '20', date: '2026-02-24', description: 'Weekend Trip', amount: 450, type: 'expense', category: 'Travel' },

  // March 2026
  { id: '21', date: '2026-03-05', description: 'Monthly Salary', amount: 5200, type: 'income', category: 'Salary' },
  { id: '22', date: '2026-03-07', description: 'Cafe & Snacks', amount: 45.20, type: 'expense', category: 'Food & Dining' },
  { id: '23', date: '2026-03-10', description: 'Water & Sewer Bill', amount: 42.00, type: 'expense', category: 'Bills & Utilities' },
  { id: '24', date: '2026-03-12', description: 'Freelance App Development', amount: 2500, type: 'income', category: 'Freelance' },
  { id: '25', date: '2026-03-14', description: 'Spotify Premium', amount: 11.99, type: 'expense', category: 'Entertainment' },
  { id: '26', date: '2026-03-16', description: 'Train Pass', amount: 85.00, type: 'expense', category: 'Transportation' },
  { id: '27', date: '2026-03-18', description: 'Electronics - Headphones', amount: 249.99, type: 'expense', category: 'Shopping' },
  { id: '28', date: '2026-03-20', description: 'Bond Interest', amount: 180, type: 'income', category: 'Investment' },
  { id: '29', date: '2026-03-23', description: 'Eye Checkup', amount: 150, type: 'expense', category: 'Healthcare' },
  { id: '30', date: '2026-03-25', description: 'Python Bootcamp', amount: 79.99, type: 'expense', category: 'Education' },
  { id: '31', date: '2026-03-27', description: 'Groceries', amount: 210.60, type: 'expense', category: 'Food & Dining' },
  { id: '32', date: '2026-03-30', description: 'Birthday Gift', amount: 65.00, type: 'expense', category: 'Shopping' },

  // April 2026
  { id: '33', date: '2026-04-01', description: 'Monthly Salary', amount: 5500, type: 'income', category: 'Salary' },
  { id: '34', date: '2026-04-02', description: 'Lunch Delivery', amount: 28.90, type: 'expense', category: 'Food & Dining' },
  { id: '35', date: '2026-04-03', description: 'Phone Bill', amount: 45.00, type: 'expense', category: 'Bills & Utilities' },
  { id: '36', date: '2026-04-04', description: 'Freelance Consulting', amount: 1500, type: 'income', category: 'Freelance' },
  { id: '37', date: '2026-04-05', description: 'Concert Tickets', amount: 120, type: 'expense', category: 'Entertainment' },
];

export const CATEGORIES: { name: string; color: string }[] = [
  { name: 'Salary', color: '#6366f1' },
  { name: 'Freelance', color: '#8b5cf6' },
  { name: 'Investment', color: '#a78bfa' },
  { name: 'Food & Dining', color: '#f97316' },
  { name: 'Shopping', color: '#ec4899' },
  { name: 'Transportation', color: '#14b8a6' },
  { name: 'Entertainment', color: '#f59e0b' },
  { name: 'Bills & Utilities', color: '#ef4444' },
  { name: 'Healthcare', color: '#10b981' },
  { name: 'Education', color: '#3b82f6' },
  { name: 'Travel', color: '#06b6d4' },
  { name: 'Other', color: '#6b7280' },
];

export const getCategoryColor = (categoryName: string): string => {
  const cat = CATEGORIES.find(c => c.name === categoryName);
  return cat ? cat.color : '#6b7280';
};
