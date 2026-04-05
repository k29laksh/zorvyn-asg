'use client';

import { useStore } from '@/store/useStore';
import { Wallet, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function SummaryCards() {
  const getTotalBalance = useStore(s => s.getTotalBalance);
  const getTotalIncome = useStore(s => s.getTotalIncome);
  const getTotalExpenses = useStore(s => s.getTotalExpenses);
  const transactions = useStore(s => s.transactions);
  const darkMode = useStore(s => s.darkMode);

  const balance = getTotalBalance();
  const income = getTotalIncome();
  const expenses = getTotalExpenses();
  const savingsRate = income > 0 ? ((income - expenses) / income) * 100 : 0;

  const fmt = (n: number) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 2 }).format(n);

  const cards = [
    {
      title: 'Total Balance', value: fmt(balance), icon: Wallet,
      trend: balance >= 0 ? 'up' : 'down',
      sub: `${transactions.length} transactions`,
      bar: 'card-bar-primary',
      iconBg: darkMode ? 'bg-indigo-500/10 text-indigo-400' : 'bg-indigo-50 text-indigo-500',
    },
    {
      title: 'Total Income', value: fmt(income), icon: TrendingUp,
      trend: 'up',
      sub: `${transactions.filter(t => t.type === 'income').length} deposits`,
      bar: 'card-bar-success',
      iconBg: darkMode ? 'bg-emerald-500/10 text-emerald-400' : 'bg-emerald-50 text-emerald-500',
    },
    {
      title: 'Total Expenses', value: fmt(expenses), icon: TrendingDown,
      trend: 'down',
      sub: `${transactions.filter(t => t.type === 'expense').length} withdrawals`,
      bar: 'card-bar-danger',
      iconBg: darkMode ? 'bg-rose-500/10 text-rose-400' : 'bg-rose-50 text-rose-500',
    },
    {
      title: 'Savings Rate', value: `${savingsRate.toFixed(1)}%`,
      icon: savingsRate >= 0 ? TrendingUp : TrendingDown,
      trend: savingsRate >= 20 ? 'up' : 'down',
      sub: savingsRate >= 20 ? 'Healthy savings' : 'Below target',
      bar: 'card-bar-warning',
      iconBg: darkMode ? 'bg-amber-500/10 text-amber-400' : 'bg-amber-50 text-amber-500',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-5 mb-6">
      {cards.map((card, i) => {
        const Icon = card.icon;
        return (
          <div
            key={card.title}
            className={`relative overflow-hidden rounded-2xl p-5 border transition-all duration-200 hover:-translate-y-1 hover:shadow-xl animate-slide-up ${card.bar}
              ${darkMode
                ? 'bg-slate-900/70 border-indigo-500/10 backdrop-blur-xl hover:border-indigo-500/25 hover:shadow-indigo-500/5'
                : 'bg-white/80 border-slate-200 hover:border-indigo-200 hover:shadow-indigo-100/40'}
              anim-delay-${i + 1}
            `}
          >
            <div className="flex items-center justify-between mb-3">
              <span className={`text-xs font-semibold uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                {card.title}
              </span>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${card.iconBg}`}>
                <Icon size={20} />
              </div>
            </div>
            <div className={`text-2xl md:text-[28px] font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              {card.value}
            </div>
            <div className="flex items-center gap-1.5 mt-2.5">
              <span className={card.trend === 'up' ? 'text-emerald-400' : 'text-rose-400'}>
                {card.trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
              </span>
              <span className={`text-xs font-medium ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                {card.sub}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
