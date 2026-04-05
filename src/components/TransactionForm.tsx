'use client';

import { useState } from 'react';
import { useStore } from '@/store/useStore';
import { Transaction, Category } from '@/types';
import { X } from 'lucide-react';

const CATEGORIES: Category[] = [
  'Salary', 'Freelance', 'Investment', 'Food & Dining', 'Shopping',
  'Transportation', 'Entertainment', 'Bills & Utilities', 'Healthcare',
  'Education', 'Travel', 'Other',
];

interface Props {
  transaction?: Transaction | null;
  onClose: () => void;
}

export default function TransactionForm({ transaction, onClose }: Props) {
  const { addTransaction, updateTransaction, darkMode } = useStore();
  const isEditing = !!transaction;

  const [form, setForm] = useState({
    date: transaction?.date || new Date().toISOString().split('T')[0],
    description: transaction?.description || '',
    amount: transaction?.amount?.toString() || '',
    type: transaction?.type || ('expense' as 'income' | 'expense'),
    category: transaction?.category || ('Other' as Category),
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.date) e.date = 'Required';
    if (!form.description.trim()) e.description = 'Required';
    if (!form.amount || parseFloat(form.amount) <= 0) e.amount = 'Enter valid amount';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    const data = {
      date: form.date,
      description: form.description.trim(),
      amount: parseFloat(form.amount),
      type: form.type as 'income' | 'expense',
      category: form.category as Category,
    };
    if (isEditing && transaction) updateTransaction(transaction.id, data);
    else addTransaction(data);
    onClose();
  };

  const inputCls = `w-full px-3.5 py-2.5 rounded-xl text-sm font-medium outline-none transition-all border
    ${darkMode
      ? 'bg-slate-800/60 border-indigo-500/10 text-slate-100 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/10'
      : 'bg-slate-50 border-slate-200 text-slate-800 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100'}`;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[200] animate-fade-in p-4" onClick={onClose}>
      <div
        className={`w-full max-w-md rounded-2xl border shadow-2xl animate-modal-slide
          ${darkMode ? 'bg-slate-900 border-indigo-500/15' : 'bg-white border-slate-200'}
        `}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className={`flex items-center justify-between px-6 py-4 border-b ${darkMode ? 'border-indigo-500/10' : 'border-slate-200'}`}>
          <h2 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            {isEditing ? 'Edit Transaction' : 'Add Transaction'}
          </h2>
          <button
            onClick={onClose}
            className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all cursor-pointer
              ${darkMode ? 'bg-slate-800 text-slate-400 hover:bg-rose-500/10 hover:text-rose-400' : 'bg-slate-100 text-slate-400 hover:bg-rose-50 hover:text-rose-500'}
            `}
          >
            <X size={18} />
          </button>
        </div>

        {/* Form */}
        <form className="p-6 flex flex-col gap-4" onSubmit={handleSubmit}>
          {/* Type toggle */}
          <div>
            <label className={`text-xs font-semibold block mb-1.5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Type</label>
            <div className={`flex gap-1 p-1 rounded-xl border ${darkMode ? 'bg-slate-800/60 border-indigo-500/10' : 'bg-slate-50 border-slate-200'}`}>
              <button
                type="button"
                onClick={() => setForm({ ...form, type: 'income' })}
                className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer
                  ${form.type === 'income'
                    ? 'bg-emerald-500/15 text-emerald-400 shadow-sm'
                    : darkMode ? 'text-slate-500' : 'text-slate-400'}
                `}
              >Income</button>
              <button
                type="button"
                onClick={() => setForm({ ...form, type: 'expense' })}
                className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer
                  ${form.type === 'expense'
                    ? 'bg-rose-500/15 text-rose-400 shadow-sm'
                    : darkMode ? 'text-slate-500' : 'text-slate-400'}
                `}
              >Expense</button>
            </div>
          </div>

          <div>
            <label className={`text-xs font-semibold block mb-1.5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Date</label>
            <input type="date" className={`${inputCls} ${errors.date ? '!border-rose-500 !ring-rose-500/10' : ''}`} value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
            {errors.date && <span className="text-xs text-rose-400 mt-1">{errors.date}</span>}
          </div>

          <div>
            <label className={`text-xs font-semibold block mb-1.5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Description</label>
            <input type="text" placeholder="Enter description..." className={`${inputCls} ${errors.description ? '!border-rose-500' : ''}`} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
            {errors.description && <span className="text-xs text-rose-400 mt-1">{errors.description}</span>}
          </div>

          <div>
            <label className={`text-xs font-semibold block mb-1.5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Amount (₹)</label>
            <input type="number" step="0.01" min="0" placeholder="0.00" className={`${inputCls} ${errors.amount ? '!border-rose-500' : ''}`} value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} />
            {errors.amount && <span className="text-xs text-rose-400 mt-1">{errors.amount}</span>}
          </div>

          <div>
            <label className={`text-xs font-semibold block mb-1.5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Category</label>
            <select className={inputCls} value={form.category} onChange={e => setForm({ ...form, category: e.target.value as Category })}>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div className="flex gap-3 justify-end pt-2">
            <button type="button" onClick={onClose}
              className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer border
                ${darkMode ? 'bg-slate-800 border-indigo-500/10 text-slate-400 hover:text-slate-200' : 'bg-slate-100 border-slate-200 text-slate-500 hover:text-slate-700'}
              `}>Cancel</button>
            <button type="submit"
              className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-0.5 transition-all cursor-pointer">
              {isEditing ? 'Save Changes' : 'Add Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
