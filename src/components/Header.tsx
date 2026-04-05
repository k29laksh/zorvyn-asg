'use client';

import { useStore } from '@/store/useStore';
import { Menu, Moon, Sun, Shield, Eye } from 'lucide-react';

export default function Header() {
  const { role, setRole, darkMode, toggleDarkMode, toggleSidebar } = useStore();

  return (
    <header className={`sticky top-0 z-30 flex items-center justify-between px-4 md:px-7 h-[72px] backdrop-blur-xl border-b transition-all duration-300
      ${darkMode ? 'bg-slate-950/80 border-indigo-500/10' : 'bg-white/80 border-slate-200'}
    `}>
      <div className="flex items-center gap-3">
        <button
          onClick={toggleSidebar}
          className={`lg:hidden w-9 h-9 rounded-xl flex items-center justify-center transition-all cursor-pointer
            ${darkMode ? 'bg-slate-800/60 border border-indigo-500/10 text-slate-400 hover:bg-indigo-500 hover:text-white' : 'bg-slate-100 border border-slate-200 text-slate-500 hover:bg-indigo-500 hover:text-white'}
          `}
          aria-label="Toggle menu"
        >
          <Menu size={20} />
        </button>
        <div>
          <h1 className={`text-lg md:text-xl font-bold tracking-tight ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>
            Finance Dashboard
          </h1>
          <p className={`text-xs hidden md:block ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
            Track your financial activity
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-3">
        {/* Role Switcher */}
        <div className={`flex rounded-full p-0.5 gap-0.5
          ${darkMode ? 'bg-slate-800/60 border border-indigo-500/10' : 'bg-slate-100 border border-slate-200'}
        `}>
          <button
            onClick={() => setRole('viewer')}
            title="Viewer role - Read only"
            className={`flex items-center gap-1.5 px-2.5 md:px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer
              ${role === 'viewer'
                ? 'bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow-md shadow-indigo-500/30'
                : darkMode ? 'text-slate-500 hover:text-slate-300' : 'text-slate-500 hover:text-slate-700'}
            `}
          >
            <Eye size={14} />
            <span className="hidden sm:inline">Viewer</span>
          </button>
          <button
            onClick={() => setRole('admin')}
            title="Admin role - Full access"
            className={`flex items-center gap-1.5 px-2.5 md:px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer
              ${role === 'admin'
                ? 'bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow-md shadow-indigo-500/30'
                : darkMode ? 'text-slate-500 hover:text-slate-300' : 'text-slate-500 hover:text-slate-700'}
            `}
          >
            <Shield size={14} />
            <span className="hidden sm:inline">Admin</span>
          </button>
        </div>

        {/* Dark Mode Toggle */}
        <button
          onClick={toggleDarkMode}
          className={`w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer
            ${darkMode
              ? 'border border-indigo-500/10 bg-slate-800/60 text-slate-400 hover:bg-amber-500/10 hover:text-amber-400 hover:border-amber-500/30'
              : 'border border-slate-200 bg-slate-100 text-slate-500 hover:bg-indigo-50 hover:text-indigo-500'}
          `}
          aria-label="Toggle theme"
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </header>
  );
}
