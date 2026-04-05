'use client';

import { useMemo } from 'react';
import { useStore } from '@/store/useStore';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { getCategoryColor } from '@/data/mockData';

export default function SpendingBreakdown() {
  const transactions = useStore(s => s.transactions);
  const darkMode = useStore(s => s.darkMode);

  const categoryData = useMemo(() => {
    const map: Record<string, number> = {};
    transactions.filter(t => t.type === 'expense').forEach(t => {
      map[t.category] = (map[t.category] || 0) + t.amount;
    });
    return Object.entries(map)
      .map(([name, value]) => ({ name, value: Math.round(value * 100) / 100, color: getCategoryColor(name) }))
      .sort((a, b) => b.value - a.value);
  }, [transactions]);

  const total = categoryData.reduce((s, d) => s + d.value, 0);

  if (categoryData.length === 0) {
    return (
      <div className={`rounded-2xl p-6 border ${darkMode ? 'bg-slate-900/70 border-indigo-500/10' : 'bg-white/80 border-slate-200'}`}>
        <h3 className={`text-base font-semibold ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>Spending Breakdown</h3>
        <div className="flex items-center justify-center min-h-[200px] text-slate-500 text-sm">No data</div>
      </div>
    );
  }

  return (
    <div className={`rounded-2xl p-5 md:p-6 border transition-all hover:shadow-lg
      ${darkMode ? 'bg-slate-900/70 border-indigo-500/10 backdrop-blur-xl hover:border-indigo-500/20 hover:shadow-indigo-500/5' : 'bg-white/80 border-slate-200 hover:border-indigo-200'}
    `}>
      <div className="flex items-center justify-between mb-5">
        <h3 className={`text-base font-semibold ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>Spending Breakdown</h3>
        <span className={`text-[11px] font-semibold px-3 py-1 rounded-full uppercase tracking-wider border
          ${darkMode ? 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20' : 'bg-indigo-50 text-indigo-500 border-indigo-100'}
        `}>By Category</span>
      </div>

      {/* Pie chart */}
      <div className="w-full mb-4">
        <ResponsiveContainer width="100%" height={240}>
          <PieChart>
            <Pie data={categoryData} cx="50%" cy="50%" innerRadius={55} outerRadius={90} paddingAngle={3} dataKey="value" stroke="none">
              {categoryData.map((e, i) => (
                <Cell key={i} fill={e.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: darkMode ? '#1e1b4b' : '#fff',
                border: `1px solid ${darkMode ? 'rgba(99,102,241,0.3)' : 'rgba(0,0,0,0.08)'}`,
                borderRadius: '12px',
                color: darkMode ? '#e2e8f0' : '#1e293b',
                boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
              }}
              formatter={(value: any) => [`₹${Number(value).toLocaleString()}`, '']}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Category List */}
      <div className="flex flex-col gap-2">
        {categoryData.slice(0, 5).map((cat) => (
          <div
            key={cat.name}
            className={`flex items-center justify-between px-3 py-2 rounded-lg transition-colors
              ${darkMode ? 'bg-slate-800/40 hover:bg-slate-800/70' : 'bg-slate-50 hover:bg-slate-100'}
            `}
          >
            <div className="flex items-center gap-2.5">
              <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: cat.color }} />
              <span className={`text-sm font-medium ${darkMode ? 'text-slate-200' : 'text-slate-700'}`}>{cat.name}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className={`text-sm font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-700'}`}>₹{cat.value.toLocaleString()}</span>
              <span className={`text-[11px] font-medium min-w-[38px] text-right ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                {((cat.value / total) * 100).toFixed(1)}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
