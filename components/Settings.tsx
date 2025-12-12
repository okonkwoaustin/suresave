import React from 'react';
import { Language, LANGUAGES } from '../types';
import { t } from '../services/translations';
import { Globe, Moon, Bell, Shield, ChevronRight } from 'lucide-react';

interface SettingsProps {
  lang: Language;
  setLang: (lang: Language) => void;
}

const Settings: React.FC<SettingsProps> = ({ lang, setLang }) => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-800">{t(lang, 'settings')}</h2>
      
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
         <div className="p-4 border-b border-slate-100">
            <h3 className="font-semibold text-slate-700 flex items-center gap-2">
               <Globe size={18} className="text-blue-500" />
               {t(lang, 'language')}
            </h3>
         </div>
         <div className="p-4 grid grid-cols-2 gap-4">
            {LANGUAGES.map(l => (
               <button
                  key={l.id}
                  onClick={() => setLang(l.id)}
                  className={`p-3 rounded-xl border flex items-center justify-between ${
                     lang === l.id 
                     ? 'bg-blue-50 border-blue-500 text-blue-700' 
                     : 'border-slate-200 hover:border-blue-300'
                  }`}
               >
                  <span className="font-medium">{l.label}</span>
                  {lang === l.id && <div className="w-2 h-2 rounded-full bg-blue-600"></div>}
               </button>
            ))}
         </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
         <div className="p-4 border-b border-slate-100">
            <h3 className="font-semibold text-slate-700 flex items-center gap-2">
               <Moon size={18} className="text-purple-500" />
               {t(lang, 'theme')}
            </h3>
         </div>
         <div className="p-4">
            <div className="flex gap-4">
               <button className="flex-1 p-4 rounded-xl border-2 border-slate-900 bg-slate-50">
                  <span className="block font-bold text-slate-900">Light</span>
               </button>
               <button className="flex-1 p-4 rounded-xl border border-slate-200 bg-slate-900 opacity-50 cursor-not-allowed" title="Coming soon">
                  <span className="block font-bold text-white">Dark</span>
               </button>
            </div>
         </div>
      </div>

      <div className="space-y-2">
         <button className="w-full bg-white p-4 rounded-xl border border-slate-100 flex items-center justify-between hover:bg-slate-50 transition-colors">
            <div className="flex items-center gap-3">
               <Bell size={20} className="text-slate-400" />
               <span className="font-medium text-slate-700">Notifications</span>
            </div>
            <ChevronRight size={18} className="text-slate-300" />
         </button>
         <button className="w-full bg-white p-4 rounded-xl border border-slate-100 flex items-center justify-between hover:bg-slate-50 transition-colors">
            <div className="flex items-center gap-3">
               <Shield size={20} className="text-slate-400" />
               <span className="font-medium text-slate-700">Privacy & Security</span>
            </div>
            <ChevronRight size={18} className="text-slate-300" />
         </button>
      </div>
    </div>
  );
};

export default Settings;
