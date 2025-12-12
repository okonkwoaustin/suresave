import React from 'react';
import { Tab, Language } from '../types';
import { t } from '../services/translations';
import { LayoutDashboard, Receipt, PiggyBank, Sparkles, LogOut, Briefcase, Settings, HelpCircle, User } from 'lucide-react';

interface SidebarProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  lang: Language;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, lang, onLogout }) => {
  const menuItems: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: t(lang, 'dashboard'), icon: <LayoutDashboard size={20} /> },
    { id: 'jobs', label: t(lang, 'jobs'), icon: <Briefcase size={20} /> },
    { id: 'transactions', label: t(lang, 'transactions'), icon: <Receipt size={20} /> },
    { id: 'savings', label: t(lang, 'savings'), icon: <PiggyBank size={20} /> },
    { id: 'advisor', label: t(lang, 'advisor'), icon: <Sparkles size={20} /> },
    { id: 'account', label: t(lang, 'account'), icon: <User size={20} /> },
    { id: 'settings', label: t(lang, 'settings'), icon: <Settings size={20} /> },
    { id: 'help', label: t(lang, 'help'), icon: <HelpCircle size={20} /> },
  ];

  return (
    <div className="w-full md:w-64 bg-white md:h-screen border-r border-slate-200 flex flex-col fixed bottom-0 md:relative z-50 md:z-auto shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] md:shadow-none transition-all">
      <div className="hidden md:flex items-center p-6 border-b border-slate-100">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl mr-3">S</div>
        <span className="text-xl font-bold text-slate-800 tracking-tight">SureSave</span>
      </div>

      <nav className="flex-1 p-2 md:p-4 flex md:flex-col justify-between md:justify-start gap-1 md:gap-2 overflow-x-auto md:overflow-visible no-scrollbar">
        {menuItems.map(item => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col md:flex-row items-center md:space-x-3 p-2 md:px-4 md:py-3 rounded-xl transition-all whitespace-nowrap ${
              activeTab === item.id 
                ? 'text-blue-600 bg-blue-50 font-semibold' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
            }`}
          >
            {item.icon}
            <span className="text-[10px] md:text-sm mt-1 md:mt-0">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="hidden md:block p-4 border-t border-slate-100">
         <button 
            onClick={onLogout}
            className="flex items-center space-x-3 text-slate-400 hover:text-red-500 px-4 py-2 transition-colors w-full"
         >
            <LogOut size={18} />
            <span className="text-sm font-medium">{t(lang, 'logout')}</span>
         </button>
      </div>
    </div>
  );
};

export default Sidebar;
