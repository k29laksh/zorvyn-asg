'use client';

import { useStore } from '@/store/useStore';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import SummaryCards from '@/components/SummaryCards';
import BalanceTrendChart from '@/components/BalanceTrendChart';
import SpendingBreakdown from '@/components/SpendingBreakdown';
import TransactionList from '@/components/TransactionList';
import InsightsSection from '@/components/InsightsSection';
import { useEffect, useState } from 'react';

export default function Home() {
  const activeSection = useStore(s => s.activeSection);
  const darkMode = useStore(s => s.darkMode);
  const sidebarOpen = useStore(s => s.sidebarOpen);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (mounted) {
      document.documentElement.classList.toggle('dark', darkMode);
      document.body.className = darkMode
        ? 'bg-slate-950 text-slate-100 min-h-screen font-sans antialiased'
        : 'bg-slate-50 text-slate-800 min-h-screen font-sans antialiased';
    }
  }, [darkMode, mounted]);

  if (!mounted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4 bg-slate-950 text-slate-400">
        <div className="w-10 h-10 border-3 border-slate-700 border-t-indigo-500 rounded-full animate-spin" />
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className={`flex-1 min-h-screen flex flex-col ${sidebarOpen ? 'lg:ml-60' : 'lg:ml-[72px]'}`}>
        <Header />
        <main className="flex-1 p-4 md:p-6 lg:p-7 max-w-[1440px] w-full mx-auto">
          {activeSection === 'dashboard' && (
            <div className="animate-fade-in">
              <SummaryCards />
              <div className="grid grid-cols-1 xl:grid-cols-5 gap-5 mb-6">
                <div className="xl:col-span-3">
                  <BalanceTrendChart />
                </div>
                <div className="xl:col-span-2">
                  <SpendingBreakdown />
                </div>
              </div>
              <div>
                <h2 className={`text-lg md:text-xl font-bold mb-5 ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>
                  Recent Transactions
                </h2>
                <TransactionList />
              </div>
            </div>
          )}

          {activeSection === 'transactions' && (
            <div className="animate-fade-in">
              <h2 className={`text-lg md:text-xl font-bold mb-5 ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>
                All Transactions
              </h2>
              <TransactionList />
            </div>
          )}

          {activeSection === 'insights' && (
            <div className="animate-fade-in">
              <h2 className={`text-lg md:text-xl font-bold mb-5 ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>
                Financial Insights
              </h2>
              <InsightsSection />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
