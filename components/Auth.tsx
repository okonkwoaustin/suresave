
import React, { useState, useEffect } from 'react';
import { User, Language, LANGUAGES } from '../types';
import { t } from '../services/translations';
import { ArrowLeft } from 'lucide-react';

interface AuthProps {
  onLogin: (user: User) => void;
  lang: Language;
  setLang: (lang: Language) => void;
  initialView?: 'login' | 'register';
  onBack: () => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin, lang, setLang, initialView = 'login', onBack }) => {
  const [isLogin, setIsLogin] = useState(initialView === 'login');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  useEffect(() => {
    setIsLogin(initialView === 'login');
  }, [initialView]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate auth
    onLogin({
      name: formData.name || (isLogin ? 'Friend' : 'Artisan'), // Default if empty on login, but usually register requires name
      email: formData.email,
      language: lang,
      onboardingCompleted: false,
      currency: 'NGN'
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md mb-6">
        <button 
          onClick={onBack}
          className="flex items-center text-slate-500 hover:text-slate-800 transition-colors"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back to Home
        </button>
      </div>

      <div className="mb-8 text-center">
         <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white font-bold text-3xl mx-auto mb-4 shadow-lg shadow-blue-200">S</div>
         <h1 className="text-3xl font-bold text-slate-800">SureSave</h1>
         <p className="text-slate-500">Your Smart Financial Partner</p>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-md border border-slate-100">
        <h2 className="text-2xl font-bold mb-6 text-slate-800">
          {isLogin ? t(lang, 'login_title') : t(lang, 'register_title')}
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">First Name</label>
              <input 
                 type="text" 
                 required 
                 className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                 value={formData.name}
                 onChange={e => setFormData({...formData, name: e.target.value})}
                 placeholder="e.g. Tobi"
              />
            </div>
          )}
          
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">{t(lang, 'phone_email')}</label>
            <input 
               type="text" 
               required 
               className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
               value={formData.email}
               onChange={e => setFormData({...formData, email: e.target.value})}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">{t(lang, 'password')}</label>
            <input 
               type="password" 
               required 
               className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
               value={formData.password}
               onChange={e => setFormData({...formData, password: e.target.value})}
            />
          </div>

          <div className="pt-2">
             <label className="block text-xs font-medium text-slate-500 mb-2">{t(lang, 'switch_lang')}</label>
             <div className="flex gap-2">
                {LANGUAGES.map(l => (
                   <button
                     key={l.id}
                     type="button"
                     onClick={() => setLang(l.id)}
                     className={`px-3 py-1 rounded-lg text-xs font-medium border ${lang === l.id ? 'bg-blue-50 border-blue-200 text-blue-700' : 'border-slate-200 text-slate-600'}`}
                   >
                     {l.label}
                   </button>
                ))}
             </div>
          </div>

          <button type="submit" className="w-full py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200 mt-4">
            {isLogin ? t(lang, 'login_title') : t(lang, 'submit')}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button 
             onClick={() => setIsLogin(!isLogin)}
             className="text-sm text-blue-600 font-medium hover:underline"
          >
            {isLogin ? "New here? Create Account" : "Already have an account? Login"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Auth;
