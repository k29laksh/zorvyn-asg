'use client';

import { useMemo } from 'react';
import { useStore } from '@/store/useStore';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { format, parseISO } from 'date-fns';

export default function BalanceTrendChart() {
  const transactions = useStore(s => s.transactions);
  const darkMode = useStore(s => s.darkMode);

  const chartData = useMemo(() => {
    const sorted = [...transactions].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );
    const monthly: Record<string, { income: number; expense: number }> = {};
    sorted.forEach((t) => {
      const key = format(parseISO(t.date), 'MMM yyyy');
      if (!monthly[key]) monthly[key] = { income: 0, expense: 0 };
      if (t.type === 'income') monthly[key].income += t.amount;
      else monthly[key].expense += t.amount;
    });
    let balance = 0;
    return Object.entries(monthly).map(([month, d]) => {
      balance += d.income - d.expense;
      return {
        month,
        income: Math.round(d.income * 100) / 100,
        expenses: Math.round(d.expense * 100) / 100,
        balance: Math.round(balance * 100) / 100,
      };
    });
  }, [transactions]);

  const txt = darkMode ? '#94a3b8' : '#64748b';
  const grid = darkMode ? 'rgba(148,163,184,0.06)' : 'rgba(0,0,0,0.05)';

  if (chartData.length === 0) {
    return (
      <div className={`rounded-2xl p-6 border ${darkMode ? 'bg-slate-900/70 border-indigo-500/10' : 'bg-white/80 border-slate-200'}`}>
        <h3 className={`text-base font-semibold ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>Balance Trend</h3>
        <div className="flex items-center justify-center min-h-[200px] text-slate-500 text-sm">No data available</div>
      </div>
    );
  }

  return (
    <div className={`rounded-2xl p-5 md:p-6 border transition-all hover:shadow-lg
      ${darkMode ? 'bg-slate-900/70 border-indigo-500/10 backdrop-blur-xl hover:border-indigo-500/20 hover:shadow-indigo-500/5' : 'bg-white/80 border-slate-200 hover:border-indigo-200'}
    `}>
      <div className="flex items-center justify-between mb-5">
        <h3 className={`text-base font-semibold ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>Balance Trend</h3>
        <span className={`text-[11px] font-semibold px-3 py-1 rounded-full uppercase tracking-wider border
          ${darkMode ? 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20' : 'bg-indigo-50 text-indigo-500 border-indigo-100'}
        `}>Monthly</span>
      </div>
      <div className="w-full">
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="incG" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="expG" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="balG" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={grid} />
            <XAxis dataKey="month" tick={{ fill: txt, fontSize: 12 }} axisLine={{ stroke: grid }} tickLine={false} />
            <YAxis tick={{ fill: txt, fontSize: 12 }} axisLine={{ stroke: grid }} tickLine={false} tickFormatter={(v) => `₹${(v / 1000).toFixed(1)}k`} />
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
            <Legend wrapperStyle={{ fontSize: '12px', color: txt }} />
            <Area type="monotone" dataKey="income" stroke="#10b981" fill="url(#incG)" strokeWidth={2} name="Income" dot={{ r: 3, fill: '#10b981' }} activeDot={{ r: 5 }} />
            <Area type="monotone" dataKey="expenses" stroke="#f43f5e" fill="url(#expG)" strokeWidth={2} name="Expenses" dot={{ r: 3, fill: '#f43f5e' }} activeDot={{ r: 5 }} />
            <Area type="monotone" dataKey="balance" stroke="#6366f1" fill="url(#balG)" strokeWidth={2.5} name="Balance" dot={{ r: 3, fill: '#6366f1' }} activeDot={{ r: 5 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
