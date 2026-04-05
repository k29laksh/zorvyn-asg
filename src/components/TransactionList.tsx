'use client';

import { useStore } from '@/store/useStore';
import { format, parseISO } from 'date-fns';
import {
  Search, Filter, Plus, Pencil, Trash2,
  ArrowUp, ArrowDown, ArrowUpDown, Download, RotateCcw,
} from 'lucide-react';
import { getCategoryColor } from '@/data/mockData';
import { Category } from '@/types';
import TransactionForm from './TransactionForm';

const CATEGORIES: Category[] = [
  'Salary', 'Freelance', 'Investment', 'Food & Dining', 'Shopping',
  'Transportation', 'Entertainment', 'Bills & Utilities', 'Healthcare',
  'Education', 'Travel', 'Other',
];

export default function TransactionList() {
  const role = useStore(s => s.role);
  const filters = useStore(s => s.filters);
  const darkMode = useStore(s => s.darkMode);
  const setSearchFilter = useStore(s => s.setSearchFilter);
  const setTypeFilter = useStore(s => s.setTypeFilter);
  const setCategoryFilter = useStore(s => s.setCategoryFilter);
  const setSortField = useStore(s => s.setSortField);
  const setSortOrder = useStore(s => s.setSortOrder);
  const resetFilters = useStore(s => s.resetFilters);
  const getFilteredTransactions = useStore(s => s.getFilteredTransactions);
  const deleteTransaction = useStore(s => s.deleteTransaction);
  const setEditingTransaction = useStore(s => s.setEditingTransaction);
  const editingTransaction = useStore(s => s.editingTransaction);
  const showAddForm = useStore(s => s.showAddForm);
  const setShowAddForm = useStore(s => s.setShowAddForm);

  const filtered = getFilteredTransactions();

  const handleSort = (field: 'date' | 'amount' | 'category') => {
    if (filters.sortField === field) setSortOrder(filters.sortOrder === 'asc' ? 'desc' : 'asc');
    else { setSortField(field); setSortOrder('desc'); }
  };

  const exportCSV = () => {
    const rows = [['Date', 'Description', 'Amount', 'Type', 'Category'], ...filtered.map(t => [t.date, t.description, t.amount.toString(), t.type, t.category])];
    const blob = new Blob([rows.map(r => r.join(',')).join('\n')], { type: 'text/csv' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'transactions.csv'; a.click();
  };

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(filtered, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'transactions.json'; a.click();
  };

  const SortIcon = ({ field }: { field: string }) => {
    if (filters.sortField !== field) return <ArrowUpDown size={13} className="opacity-30 inline ml-1" />;
    return filters.sortOrder === 'asc'
      ? <ArrowUp size={13} className="text-indigo-400 inline ml-1" />
      : <ArrowDown size={13} className="text-indigo-400 inline ml-1" />;
  };

  const selCls = `text-sm px-3 py-2 rounded-xl outline-none border transition-all cursor-pointer
    ${darkMode ? 'bg-slate-800/60 border-indigo-500/10 text-slate-200 focus:border-indigo-500/40' : 'bg-slate-50 border-slate-200 text-slate-700 focus:border-indigo-400'}`;

  return (
    <div className={`rounded-2xl border overflow-hidden
      ${darkMode ? 'bg-slate-900/70 border-indigo-500/10 backdrop-blur-xl' : 'bg-white/80 border-slate-200'}
    `}>
      {/* Toolbar */}
      <div className={`flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3 p-4 border-b
        ${darkMode ? 'border-indigo-500/10' : 'border-slate-200'}
      `}>
        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
          <div className="relative flex-1 min-w-[180px] lg:flex-none lg:w-[220px]">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text" placeholder="Search transactions..."
              value={filters.search} onChange={(e) => setSearchFilter(e.target.value)}
              className={`w-full pl-9 pr-3 py-2 rounded-xl text-sm outline-none border transition-all
                ${darkMode ? 'bg-slate-800/60 border-indigo-500/10 text-slate-200 placeholder:text-slate-600 focus:border-indigo-500/40' : 'bg-slate-50 border-slate-200 text-slate-700 placeholder:text-slate-400 focus:border-indigo-400'}
              `}
            />
          </div>
          <div className="flex items-center gap-1.5">
            <Filter size={13} className="text-slate-500" />
            <select className={selCls} value={filters.type} onChange={(e) => setTypeFilter(e.target.value as 'all' | 'income' | 'expense')}>
              <option value="all">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
          <select className={selCls} value={filters.category} onChange={(e) => setCategoryFilter(e.target.value as Category | 'all')}>
            <option value="all">All Categories</option>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <button onClick={resetFilters} title="Reset"
            className={`p-2 rounded-xl border transition-all cursor-pointer ${darkMode ? 'border-indigo-500/10 text-slate-500 hover:text-slate-200 hover:bg-slate-800' : 'border-slate-200 text-slate-400 hover:text-slate-700 hover:bg-slate-100'}`}>
            <RotateCcw size={14} />
          </button>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button onClick={exportCSV} className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border transition-all cursor-pointer ${darkMode ? 'border-indigo-500/10 text-slate-400 hover:text-slate-200 hover:bg-slate-800' : 'border-slate-200 text-slate-500 hover:text-slate-700 hover:bg-slate-100'}`}>
            <Download size={13} /><span>CSV</span>
          </button>
          <button onClick={exportJSON} className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border transition-all cursor-pointer ${darkMode ? 'border-indigo-500/10 text-slate-400 hover:text-slate-200 hover:bg-slate-800' : 'border-slate-200 text-slate-500 hover:text-slate-700 hover:bg-slate-100'}`}>
            <Download size={13} /><span>JSON</span>
          </button>
          {role === 'admin' && (
            <button onClick={() => setShowAddForm(true)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow-md shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-0.5 transition-all cursor-pointer">
              <Plus size={15} /><span>Add</span>
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <p className={`text-base font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>No transactions found</p>
            <p className={`text-sm mt-1 ${darkMode ? 'text-slate-600' : 'text-slate-400'}`}>
              {filters.search || filters.type !== 'all' || filters.category !== 'all' ? 'Try adjusting your filters' : 'Add your first transaction'}
            </p>
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <table className="w-full hidden md:table">
              <thead>
                <tr className={darkMode ? 'bg-slate-800/30' : 'bg-slate-50'}>
                  {[
                    { key: 'date', label: 'Date' },
                    { key: null, label: 'Description' },
                    { key: 'amount', label: 'Amount' },
                    { key: 'category', label: 'Category' },
                    { key: null, label: 'Type' },
                  ].map((col, i) => (
                    <th
                      key={i}
                      onClick={col.key ? () => handleSort(col.key as 'date' | 'amount' | 'category') : undefined}
                      className={`px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider select-none border-b
                        ${darkMode ? 'text-slate-500 border-indigo-500/10' : 'text-slate-400 border-slate-200'}
                        ${col.key ? 'cursor-pointer hover:text-indigo-400' : ''}
                      `}
                    >
                      {col.label} {col.key && <SortIcon field={col.key} />}
                    </th>
                  ))}
                  {role === 'admin' && (
                    <th className={`px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider border-b ${darkMode ? 'text-slate-500 border-indigo-500/10' : 'text-slate-400 border-slate-200'}`}>
                      Actions
                    </th>
                  )}
                </tr>
              </thead>
              <tbody>
                {filtered.map((t) => (
                  <tr key={t.id} className={`transition-colors ${darkMode ? 'hover:bg-slate-800/40' : 'hover:bg-slate-50'}`}>
                    <td className={`px-5 py-3.5 text-sm font-medium whitespace-nowrap border-b ${darkMode ? 'text-slate-400 border-indigo-500/5' : 'text-slate-500 border-slate-100'}`}>
                      {format(parseISO(t.date), 'MMM dd, yyyy')}
                    </td>
                    <td className={`px-5 py-3.5 text-sm font-medium max-w-[250px] truncate border-b ${darkMode ? 'text-slate-200 border-indigo-500/5' : 'text-slate-700 border-slate-100'}`}>
                      {t.description}
                    </td>
                    <td className={`px-5 py-3.5 text-sm font-bold tabular-nums whitespace-nowrap border-b ${darkMode ? 'border-indigo-500/5' : 'border-slate-100'} ${t.type === 'income' ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {t.type === 'income' ? '+' : '-'}₹{t.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </td>
                    <td className={`px-5 py-3.5 border-b ${darkMode ? 'border-indigo-500/5' : 'border-slate-100'}`}>
                      <span className="inline-flex px-2.5 py-1 rounded-full text-[11px] font-semibold border"
                        style={{ backgroundColor: `${getCategoryColor(t.category)}15`, color: getCategoryColor(t.category), borderColor: `${getCategoryColor(t.category)}30` }}>
                        {t.category}
                      </span>
                    </td>
                    <td className={`px-5 py-3.5 border-b ${darkMode ? 'border-indigo-500/5' : 'border-slate-100'}`}>
                      <span className={`inline-flex px-2.5 py-1 rounded-full text-[11px] font-semibold capitalize border
                        ${t.type === 'income' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border-rose-500/20'}
                      `}>{t.type}</span>
                    </td>
                    {role === 'admin' && (
                      <td className={`px-5 py-3.5 border-b ${darkMode ? 'border-indigo-500/5' : 'border-slate-100'}`}>
                        <div className="flex gap-1.5">
                          <button onClick={() => setEditingTransaction(t)} className={`w-7 h-7 rounded-lg flex items-center justify-center border transition-all cursor-pointer ${darkMode ? 'border-indigo-500/10 text-slate-500 hover:bg-indigo-500/10 hover:text-indigo-400' : 'border-slate-200 text-slate-400 hover:bg-indigo-50 hover:text-indigo-500'}`}>
                            <Pencil size={13} />
                          </button>
                          <button onClick={() => { if (window.confirm('Delete?')) deleteTransaction(t.id); }} className={`w-7 h-7 rounded-lg flex items-center justify-center border transition-all cursor-pointer ${darkMode ? 'border-indigo-500/10 text-slate-500 hover:bg-rose-500/10 hover:text-rose-400' : 'border-slate-200 text-slate-400 hover:bg-rose-50 hover:text-rose-500'}`}>
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Mobile Cards */}
            <div className="md:hidden flex flex-col gap-3 p-3">
              {filtered.map((t) => (
                <div key={t.id} className={`rounded-xl p-4 border ${darkMode ? 'bg-slate-800/30 border-indigo-500/10' : 'bg-slate-50 border-slate-200'}`}>
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className={`text-sm font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-700'}`}>{t.description}</p>
                      <p className={`text-xs mt-0.5 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>{format(parseISO(t.date), 'MMM dd, yyyy')}</p>
                    </div>
                    <span className={`text-base font-bold ${t.type === 'income' ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {t.type === 'income' ? '+' : '-'}₹{t.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex gap-2">
                      <span className="inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold border"
                        style={{ backgroundColor: `${getCategoryColor(t.category)}15`, color: getCategoryColor(t.category), borderColor: `${getCategoryColor(t.category)}30` }}>
                        {t.category}
                      </span>
                      <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold capitalize border
                        ${t.type === 'income' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border-rose-500/20'}
                      `}>{t.type}</span>
                    </div>
                    {role === 'admin' && (
                      <div className="flex gap-1">
                        <button onClick={() => setEditingTransaction(t)} className={`w-7 h-7 rounded-lg flex items-center justify-center border transition-all cursor-pointer ${darkMode ? 'border-indigo-500/10 text-slate-500 hover:text-indigo-400' : 'border-slate-200 text-slate-400 hover:text-indigo-500'}`}>
                          <Pencil size={12} />
                        </button>
                        <button onClick={() => { if (window.confirm('Delete?')) deleteTransaction(t.id); }} className={`w-7 h-7 rounded-lg flex items-center justify-center border transition-all cursor-pointer ${darkMode ? 'border-indigo-500/10 text-slate-500 hover:text-rose-400' : 'border-slate-200 text-slate-400 hover:text-rose-500'}`}>
                          <Trash2 size={12} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Footer */}
      <div className={`px-5 py-3 border-t ${darkMode ? 'border-indigo-500/10' : 'border-slate-200'}`}>
        <span className={`text-xs font-medium ${darkMode ? 'text-slate-600' : 'text-slate-400'}`}>
          Showing {filtered.length} transaction{filtered.length !== 1 ? 's' : ''}
        </span>
      </div>

      {showAddForm && <TransactionForm onClose={() => setShowAddForm(false)} />}
      {editingTransaction && <TransactionForm transaction={editingTransaction} onClose={() => setEditingTransaction(null)} />}
    </div>
  );
}
