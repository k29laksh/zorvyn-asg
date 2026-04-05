'use client';

import { useMemo } from 'react';
import { useStore } from '@/store/useStore';
import { format, parseISO } from 'date-fns';
import {
  TrendingUp, TrendingDown, PiggyBank, AlertTriangle, BarChart3, Calendar,
} from 'lucide-react';
import { getCategoryColor } from '@/data/mockData';

export default function InsightsSection() {
  const transactions = useStore(s => s.transactions);
  const darkMode = useStore(s => s.darkMode);

  const insights = useMemo(() => {
    if (transactions.length === 0) return null;
    const expenses = transactions.filter(t => t.type === 'expense');
    const incomes = transactions.filter(t => t.type === 'income');

    // Category totals
    const catTotals: Record<string, number> = {};
    expenses.forEach(t => { catTotals[t.category] = (catTotals[t.category] || 0) + t.amount; });
    const sorted = Object.entries(catTotals).sort((a, b) => b[1] - a[1]);
    const highest = sorted[0] || ['N/A', 0];

    // Monthly
    const mInc: Record<string, number> = {};
    const mExp: Record<string, number> = {};
    transactions.forEach(t => {
      const k = format(parseISO(t.date), 'yyyy-MM');
      if (t.type === 'income') mInc[k] = (mInc[k] || 0) + t.amount;
      else mExp[k] = (mExp[k] || 0) + t.amount;
    });
    const months = Object.keys({ ...mInc, ...mExp }).sort();
    const latest = months[months.length - 1] || '';
    const prev = months[months.length - 2] || '';
    const latE = mExp[latest] || 0;
    const prevE = mExp[prev] || 0;
    const expChange = prevE > 0 ? ((latE - prevE) / prevE) * 100 : 0;
    const latI = mInc[latest] || 0;
    const prevI = mInc[prev] || 0;
    const incChange = prevI > 0 ? ((latI - prevI) / prevI) * 100 : 0;

    const avgExp = expenses.length > 0 ? expenses.reduce((s, t) => s + t.amount, 0) / expenses.length : 0;
    const avgInc = incomes.length > 0 ? incomes.reduce((s, t) => s + t.amount, 0) / incomes.length : 0;
    const bigExp = expenses.length > 0 ? expenses.reduce((m, t) => t.amount > m.amount ? t : m, expenses[0]) : null;
    const bigInc = incomes.length > 0 ? incomes.reduce((m, t) => t.amount > m.amount ? t : m, incomes[0]) : null;

    return { highest, expChange, incChange, prev, avgExp, avgInc, bigExp, bigInc, totalMonths: months.length, sorted };
  }, [transactions]);

  const fmtMonth = (m: string) => { try { return format(parseISO(`${m}-01`), 'MMM yyyy'); } catch { return m || 'N/A'; } };

  if (!insights) {
    return (
      <div className={`rounded-2xl p-6 border ${darkMode ? 'bg-slate-900/70 border-indigo-500/10' : 'bg-white/80 border-slate-200'}`}>
        <h3 className={`text-base font-semibold ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>Insights</h3>
        <div className="flex items-center justify-center min-h-[200px] text-slate-500 text-sm">No data</div>
      </div>
    );
  }

  const cards = [
    {
      icon: AlertTriangle, title: 'Highest Spending', value: insights.highest[0] as string,
      sub: `₹${(insights.highest[1] as number).toLocaleString(undefined, { minimumFractionDigits: 2 })} total spent`,
      iconCls: `bg-[${getCategoryColor(insights.highest[0] as string)}25]`,
      iconColor: getCategoryColor(insights.highest[0] as string),
      highlight: true,
    },
    {
      icon: insights.expChange <= 0 ? TrendingDown : TrendingUp, title: 'Expense Trend',
      value: `${insights.expChange >= 0 ? '+' : ''}${insights.expChange.toFixed(1)}%`,
      sub: `vs ${fmtMonth(insights.prev)}`,
      valueCls: insights.expChange <= 0 ? 'text-emerald-400' : 'text-rose-400',
      iconCls: insights.expChange <= 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400',
    },
    {
      icon: insights.incChange >= 0 ? TrendingUp : TrendingDown, title: 'Income Trend',
      value: `${insights.incChange >= 0 ? '+' : ''}${insights.incChange.toFixed(1)}%`,
      sub: `vs ${fmtMonth(insights.prev)}`,
      valueCls: insights.incChange >= 0 ? 'text-emerald-400' : 'text-rose-400',
      iconCls: insights.incChange >= 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400',
    },
    {
      icon: PiggyBank, title: 'Avg Expense', value: `₹${insights.avgExp.toFixed(2)}`,
      sub: 'per transaction', iconCls: 'bg-amber-500/10 text-amber-400',
    },
    {
      icon: BarChart3, title: 'Avg Income', value: `₹${insights.avgInc.toFixed(2)}`,
      sub: 'per deposit', iconCls: 'bg-emerald-500/10 text-emerald-400',
    },
    {
      icon: Calendar, title: 'Data Span', value: `${insights.totalMonths} months`,
      sub: `${transactions.length} transactions`, iconCls: 'bg-indigo-500/10 text-indigo-400',
    },
  ];

  return (
    <div>
      {/* Insight Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {cards.map((c, i) => {
          const Icon = c.icon;
          return (
            <div
              key={c.title}
              className={`flex items-start gap-4 rounded-2xl p-5 border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg animate-slide-up anim-delay-${i + 1}
                ${c.highlight
                  ? darkMode ? 'bg-gradient-to-br from-slate-900/70 to-rose-500/5 border-rose-500/15' : 'bg-gradient-to-br from-white to-rose-50 border-rose-200'
                  : darkMode ? 'bg-slate-900/70 border-indigo-500/10 backdrop-blur-xl hover:border-indigo-500/20' : 'bg-white/80 border-slate-200 hover:border-indigo-200'
                }
              `}
            >
              <div
                className={`w-11 h-11 min-w-[44px] rounded-xl flex items-center justify-center ${c.iconCls}`}
                style={c.iconColor ? { backgroundColor: `${c.iconColor}15`, color: c.iconColor } : undefined}
              >
                <Icon size={22} />
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-xs font-semibold uppercase tracking-wider ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>{c.title}</p>
                <p className={`text-xl font-bold mt-1 ${c.valueCls || (darkMode ? 'text-white' : 'text-slate-800')}`}>{c.value}</p>
                <p className={`text-xs mt-0.5 ${darkMode ? 'text-slate-600' : 'text-slate-400'}`}>{c.sub}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Notable Transactions */}
        <div className={`rounded-2xl p-5 md:p-6 border transition-all hover:shadow-lg
          ${darkMode ? 'bg-slate-900/70 border-indigo-500/10 backdrop-blur-xl hover:border-indigo-500/20' : 'bg-white/80 border-slate-200 hover:border-indigo-200'}
        `}>
          <h3 className={`text-base font-semibold mb-4 ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>Notable Transactions</h3>
          <div className="flex flex-col gap-3">
            {insights.bigInc && (
              <div className={`flex items-center gap-3.5 p-3.5 rounded-xl ${darkMode ? 'bg-slate-800/40' : 'bg-slate-50'}`}>
                <div className="w-9 h-9 min-w-[36px] rounded-lg flex items-center justify-center bg-emerald-500/10 text-emerald-400">
                  <TrendingUp size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-[11px] font-semibold uppercase tracking-wider ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Largest Income</p>
                  <p className={`text-sm font-medium mt-0.5 ${darkMode ? 'text-slate-200' : 'text-slate-700'}`}>{insights.bigInc.description}</p>
                </div>
                <span className="text-sm font-bold text-emerald-400 whitespace-nowrap">+₹{insights.bigInc.amount.toLocaleString()}</span>
              </div>
            )}
            {insights.bigExp && (
              <div className={`flex items-center gap-3.5 p-3.5 rounded-xl ${darkMode ? 'bg-slate-800/40' : 'bg-slate-50'}`}>
                <div className="w-9 h-9 min-w-[36px] rounded-lg flex items-center justify-center bg-rose-500/10 text-rose-400">
                  <TrendingDown size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-[11px] font-semibold uppercase tracking-wider ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Largest Expense</p>
                  <p className={`text-sm font-medium mt-0.5 ${darkMode ? 'text-slate-200' : 'text-slate-700'}`}>{insights.bigExp.description}</p>
                </div>
                <span className="text-sm font-bold text-rose-400 whitespace-nowrap">-₹{insights.bigExp.amount.toLocaleString()}</span>
              </div>
            )}
          </div>
        </div>

        {/* Category Bars */}
        <div className={`rounded-2xl p-5 md:p-6 border transition-all hover:shadow-lg
          ${darkMode ? 'bg-slate-900/70 border-indigo-500/10 backdrop-blur-xl hover:border-indigo-500/20' : 'bg-white/80 border-slate-200 hover:border-indigo-200'}
        `}>
          <h3 className={`text-base font-semibold mb-4 ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>All Spending Categories</h3>
          <div className="flex flex-col gap-3.5">
            {insights.sorted.map(([name, amount]) => {
              const max = insights.sorted[0][1] as number;
              const pct = ((amount as number) / max) * 100;
              return (
                <div key={name}>
                  <div className="flex justify-between mb-1.5">
                    <span className={`text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>{name}</span>
                    <span className={`text-sm font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>₹{(amount as number).toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className={`h-1.5 rounded-full overflow-hidden ${darkMode ? 'bg-slate-800' : 'bg-slate-100'}`}>
                    <div className="h-full rounded-full transition-all duration-700" style={{ width: `${pct}%`, backgroundColor: getCategoryColor(name) }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
