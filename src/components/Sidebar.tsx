'use client';

import { useStore } from '@/store/useStore';
import {
  LayoutDashboard,
  ArrowLeftRight,
  Lightbulb,
  ChevronLeft,
  Wallet,
} from 'lucide-react';

const navItems = [
  { key: 'dashboard' as const, label: 'Dashboard', icon: LayoutDashboard },
  { key: 'transactions' as const, label: 'Transactions', icon: ArrowLeftRight },
  { key: 'insights' as const, label: 'Insights', icon: Lightbulb },
];

export default function Sidebar() {
  const { activeSection, setActiveSection, sidebarOpen, toggleSidebar, darkMode } = useStore();

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      <aside
        className={`fixed top-0 left-0 h-screen z-50 flex flex-col border-r transition-all duration-300 ease-in-out
          ${darkMode ? 'bg-slate-950/95 border-indigo-500/10' : 'bg-white/95 border-slate-200'}
          backdrop-blur-xl
          ${sidebarOpen ? 'translate-x-0 w-60' : '-translate-x-full lg:translate-x-0 lg:w-[72px] w-60'}
        `}
      >
        {/* Header */}
        <div className={`relative flex items-center justify-between px-4 py-5 min-h-[72px] border-b ${darkMode ? 'border-indigo-500/10' : 'border-slate-200'}`}>
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-9 h-9 min-w-[36px] bg-gradient-to-br from-indigo-500 to-violet-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-500/30">
              <Wallet size={20} />
            </div>
            <span className={`text-lg font-bold gradient-text whitespace-nowrap transition-opacity duration-300 ${sidebarOpen ? 'opacity-100' : 'opacity-0 hidden'}`}>
              FinanceHub
            </span>
          </div>
          <button
            onClick={toggleSidebar}
            className={`absolute -right-3 top-6 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 transition-all cursor-pointer shadow-sm
              ${darkMode ? 'bg-slate-800 border border-indigo-500/20 text-slate-300 hover:bg-indigo-500 hover:text-white hover:border-indigo-500' : 'bg-white border border-slate-200 text-slate-500 hover:bg-indigo-500 hover:text-white'}
            `}
            aria-label="Toggle sidebar"
          >
            <ChevronLeft
              size={14}
              className={`transition-transform duration-300 ${sidebarOpen ? '' : 'rotate-180'}`}
            />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 flex flex-col gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.key;
            return (
              <button
                key={item.key}
                onClick={() => {
                  setActiveSection(item.key);
                  if (window.innerWidth < 1024) toggleSidebar();
                }}
                title={item.label}
                className={`flex items-center gap-3.5 px-3.5 py-3 rounded-xl text-sm font-medium transition-all relative cursor-pointer w-full text-left
                  ${isActive
                    ? darkMode ? 'bg-indigo-500/12 text-indigo-300' : 'bg-indigo-50 text-indigo-600'
                    : darkMode ? 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
                  }
                `}
              >
                <Icon size={20} />
                {sidebarOpen && <span>{item.label}</span>}
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-6 bg-gradient-to-b from-indigo-500 to-violet-500 rounded-r" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className={`p-4 border-t ${darkMode ? 'border-indigo-500/10' : 'border-slate-200'}`}>
          {sidebarOpen && (
            <div className="text-center">
              <p className={`text-[11px] font-medium ${darkMode ? 'text-slate-600' : 'text-slate-400'}`}>v1.0.0</p>
              <p className={`text-[10px] ${darkMode ? 'text-slate-700' : 'text-slate-400'}`}>Finance Dashboard</p>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
