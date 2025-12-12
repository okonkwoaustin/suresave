import React from 'react';
import { Language } from '../types';
import { t } from '../services/translations';
import { MessageCircle, FileText, Phone } from 'lucide-react';

interface HelpProps {
  lang: Language;
}

const Help: React.FC<HelpProps> = ({ lang }) => {
  const tips = [
    { title: "How to save faster?", desc: "Set a small percentage (e.g. 10%) to save automatically after every job." },
    { title: "Is my money safe?", desc: "Yes, SureSave uses secure encryption to protect your data locally." },
    { title: "Can I withdraw?", desc: "This is a tracker app. Your money remains in your actual bank account." },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-800">{t(lang, 'help')}</h2>

      <div className="bg-blue-600 rounded-2xl p-6 text-white shadow-lg shadow-blue-200">
         <h3 className="text-xl font-bold mb-2">Need assistance?</h3>
         <p className="opacity-90 mb-4">Our support team is available 24/7 to help you.</p>
         <button className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
            Contact Support
         </button>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
         {tips.map((tip, i) => (
            <div key={i} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
               <h4 className="font-bold text-slate-800 mb-2">{tip.title}</h4>
               <p className="text-slate-500 text-sm">{tip.desc}</p>
            </div>
         ))}
      </div>

      <h3 className="font-bold text-slate-800 mt-6">Quick Actions</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
         <button className="flex items-center gap-3 bg-white p-4 rounded-xl border border-slate-100 hover:bg-slate-50">
            <div className="bg-green-100 p-2 rounded-lg text-green-600"><MessageCircle size={20} /></div>
            <span className="font-medium text-slate-700">Chat with Us</span>
         </button>
         <button className="flex items-center gap-3 bg-white p-4 rounded-xl border border-slate-100 hover:bg-slate-50">
            <div className="bg-orange-100 p-2 rounded-lg text-orange-600"><FileText size={20} /></div>
            <span className="font-medium text-slate-700">User Guide</span>
         </button>
         <button className="flex items-center gap-3 bg-white p-4 rounded-xl border border-slate-100 hover:bg-slate-50">
            <div className="bg-purple-100 p-2 rounded-lg text-purple-600"><Phone size={20} /></div>
            <span className="font-medium text-slate-700">Call Center</span>
         </button>
      </div>
    </div>
  );
};

export default Help;
