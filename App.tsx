
import React, { useState, useEffect } from 'react';
import { Transaction, Goal, Tab, User, Job, Language } from './types';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Transactions from './components/Transactions';
import Goals from './components/Goals';
import Jobs from './components/Jobs';
import AIAdvisor from './components/AIAdvisor';
import Settings from './components/Settings';
import Help from './components/Help';
import Account from './components/Account';
import Auth from './components/Auth';
import Onboarding from './components/Onboarding';
import Home from './components/Home';
import { Bell, PiggyBank, X, Check } from 'lucide-react';
import { t } from './services/translations';

const App: React.FC = () => {
  // --- STATE ---
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('suresave_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [showLanding, setShowLanding] = useState<boolean>(!user);
  const [authView, setAuthView] = useState<'login' | 'register'>('login');

  const [lang, setLang] = useState<Language>(user?.language || 'en');

  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('suresave_transactions');
    return saved ? JSON.parse(saved) : [
      { id: '1', date: '2023-10-25', description: 'Opening Balance', amount: 4500, type: 'income', category: 'Income' },
    ];
  });

  const [jobs, setJobs] = useState<Job[]>(() => {
     const saved = localStorage.getItem('suresave_jobs');
     return saved ? JSON.parse(saved) : [];
  });

  const [goals, setGoals] = useState<Goal[]>(() => {
    const saved = localStorage.getItem('suresave_goals');
    return saved ? JSON.parse(saved) : [
      { id: '1', name: 'New Shop', targetAmount: 500000, currentAmount: 120000, icon: '🏪', color: 'bg-purple-500' },
      { id: '2', name: 'School Fees', targetAmount: 150000, currentAmount: 45000, icon: '🎓', color: 'bg-blue-500' }
    ];
  });

  // Auto-save Modal State
  const [pendingJob, setPendingJob] = useState<Job | null>(null);
  const [selectedGoalId, setSelectedGoalId] = useState<string>('');

  // --- PERSISTENCE ---
  useEffect(() => {
    if (user) localStorage.setItem('suresave_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
     if(user && user.language !== lang) {
        setUser({...user, language: lang});
     }
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('suresave_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('suresave_goals', JSON.stringify(goals));
  }, [goals]);

  useEffect(() => {
     localStorage.setItem('suresave_jobs', JSON.stringify(jobs));
  }, [jobs]);

  // Set default goal when modal opens
  useEffect(() => {
     if (pendingJob && goals.length > 0) {
        setSelectedGoalId(goals[0].id);
     }
  }, [pendingJob, goals]);


  // --- HANDLERS ---
  const handleLogin = (u: User) => {
    setUser(u);
    setLang(u.language);
    setShowLanding(false);
  };

  const handleLogout = () => {
     setUser(null);
     setActiveTab('dashboard');
     localStorage.removeItem('suresave_user');
     setShowLanding(true);
  };

  const handleCompleteOnboarding = () => {
     if (user) {
        setUser({...user, onboardingCompleted: true});
     }
  };

  const handleAddTransaction = (newTx: Omit<Transaction, 'id'>) => {
    const tx: Transaction = { ...newTx, id: Date.now().toString() };
    setTransactions(prev => [tx, ...prev]);
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const handleAddJob = (newJob: Omit<Job, 'id' | 'status'>) => {
     const job: Job = { ...newJob, id: Date.now().toString(), status: 'completed' };
     setJobs(prev => [job, ...prev]);
     
     // Add to transactions automatically
     handleAddTransaction({
        date: job.date,
        description: `Job: ${job.clientName}`,
        amount: job.amount,
        type: 'income',
        category: 'Business',
        relatedJobId: job.id
     });

     // Trigger Auto-save if there are goals
     if (goals.length > 0) {
        setPendingJob(job);
     }
  };

  const handleAutoSave = (percentage: number) => {
     if (!pendingJob || !selectedGoalId) return;

     const amountToSave = pendingJob.amount * (percentage / 100);
     const targetGoal = goals.find(g => g.id === selectedGoalId);
     
     if (!targetGoal) return;

     // 1. Add 'Expense/Transfer' transaction
     handleAddTransaction({
        date: new Date().toISOString().split('T')[0],
        description: `Save ${percentage}% for ${targetGoal.name}`,
        amount: amountToSave,
        type: 'expense',
        category: 'Saving',
        relatedJobId: pendingJob.id
     });

     // 2. Add to selected goal
     setGoals(prev => prev.map(g => {
        if (g.id === selectedGoalId) {
           return { ...g, currentAmount: g.currentAmount + amountToSave };
        }
        return g;
     }));

     // 3. Update Job status with related goal
     setJobs(prev => prev.map(j => 
        j.id === pendingJob.id ? { ...j, savedAmount: amountToSave, relatedGoalId: selectedGoalId } : j
     ));
     
     setPendingJob(null);
  };

  const handleAddGoal = (newGoal: Omit<Goal, 'id'>) => {
    const g: Goal = { ...newGoal, id: Date.now().toString() };
    setGoals(prev => [...prev, g]);
  };

  const handleUpdateGoal = (id: string, amount: number) => {
    setGoals(prev => prev.map(g => {
        if (g.id === id) {
            return { ...g, currentAmount: g.currentAmount + amount };
        }
        return g;
    }));
  };

  const handleDeleteGoal = (id: string) => {
    setGoals(prev => prev.filter(g => g.id !== id));
  };

  const handleNavigateFromHome = (view: 'login' | 'register') => {
    setAuthView(view);
    setShowLanding(false);
  };


  // --- VIEWS ---
  if (!user) {
    if (showLanding) {
      return <Home onNavigate={handleNavigateFromHome} />;
    }
    return (
      <Auth 
        onLogin={handleLogin} 
        lang={lang} 
        setLang={setLang} 
        initialView={authView} 
        onBack={() => setShowLanding(true)}
      />
    );
  }

  if (!user.onboardingCompleted) {
     return <Onboarding user={user} lang={lang} onComplete={handleCompleteOnboarding} />;
  }

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900 pb-20 md:pb-0">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} lang={lang} onLogout={handleLogout} />
      
      <main className="flex-1 max-h-screen overflow-y-auto overflow-x-hidden relative">
        {/* Mobile Header */}
        <div className="md:hidden bg-white p-4 flex items-center justify-between border-b border-slate-100 sticky top-0 z-40">
           <div className="flex items-center space-x-2">
             <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">S</div>
             <span className="font-bold text-lg text-slate-800">SureSave</span>
           </div>
           <button className="p-2 text-slate-500">
             <Bell size={20} />
           </button>
        </div>

        {/* Desktop Header Area */}
        <div className="hidden md:flex justify-between items-center px-8 py-6">
            <h1 className="text-2xl font-bold text-slate-800">
               {t(lang, activeTab)}
            </h1>
            <div className="flex items-center space-x-4">
                <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors relative">
                    <Bell size={20} />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-slate-50"></span>
                </button>
                <button onClick={() => setActiveTab('account')} className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 text-white flex items-center justify-center text-sm font-medium border-2 border-white shadow-sm hover:ring-2 hover:ring-blue-200 transition-all">
                    {user.name.charAt(0)}
                </button>
            </div>
        </div>

        <div className="p-4 md:px-8 md:pb-8 max-w-7xl mx-auto">
          {activeTab === 'dashboard' && (
            <Dashboard transactions={transactions} goals={goals} jobs={jobs} lang={lang} user={user} />
          )}
          {activeTab === 'jobs' && (
             <Jobs jobs={jobs} onAddJob={handleAddJob} goals={goals} lang={lang} />
          )}
          {activeTab === 'transactions' && (
            <Transactions 
              transactions={transactions} 
              onAddTransaction={handleAddTransaction}
              onDeleteTransaction={handleDeleteTransaction}
              lang={lang}
            />
          )}
          {activeTab === 'savings' && (
            <Goals 
              goals={goals} 
              onAddGoal={handleAddGoal} 
              onUpdateGoal={handleUpdateGoal}
              onDeleteGoal={handleDeleteGoal}
              lang={lang}
            />
          )}
          {activeTab === 'advisor' && (
            <AIAdvisor transactions={transactions} goals={goals} lang={lang} />
          )}
          {activeTab === 'settings' && (
             <Settings lang={lang} setLang={setLang} />
          )}
          {activeTab === 'help' && (
             <Help lang={lang} />
          )}
          {activeTab === 'account' && (
             <Account user={user} />
          )}
        </div>

        {/* Auto Save Modal */}
        {pendingJob && (
           <div className="fixed inset-0 bg-black/50 z-[60] flex items-end md:items-center justify-center p-4">
              <div className="bg-white w-full max-w-md rounded-3xl p-6 animate-fade-in shadow-2xl relative">
                 <button 
                    onClick={() => setPendingJob(null)}
                    className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
                 >
                    <X size={20} />
                 </button>
                 
                 <div className="text-center mb-6">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                       <PiggyBank size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-800">{t(lang, 'save_prompt_title')}</h3>
                    <p className="text-slate-500 mt-2">{t(lang, 'save_prompt_desc')}</p>
                 </div>

                 {goals.length > 0 && (
                   <div className="mb-6">
                     <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">{t(lang, 'select_goal')}</label>
                     <div className="grid gap-2 max-h-40 overflow-y-auto">
                       {goals.map(goal => (
                         <button
                           key={goal.id}
                           onClick={() => setSelectedGoalId(goal.id)}
                           className={`flex items-center p-3 rounded-xl border transition-all ${
                             selectedGoalId === goal.id 
                               ? 'border-blue-500 bg-blue-50 ring-1 ring-blue-500' 
                               : 'border-slate-200 hover:bg-slate-50'
                           }`}
                         >
                           <span className={`w-8 h-8 rounded-full ${goal.color} bg-opacity-10 flex items-center justify-center mr-3 text-lg`}>
                             {goal.icon}
                           </span>
                           <span className="flex-1 text-left font-medium text-slate-800">{goal.name}</span>
                           {selectedGoalId === goal.id && <Check size={18} className="text-blue-600" />}
                         </button>
                       ))}
                     </div>
                   </div>
                 )}

                 <div className="grid grid-cols-3 gap-3 mb-6">
                    {[10, 20, 50].map(pct => (
                       <button 
                          key={pct}
                          onClick={() => handleAutoSave(pct)}
                          className="py-3 rounded-xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50 transition-colors flex flex-col items-center justify-center group"
                       >
                          <span className="font-bold text-lg text-slate-800 group-hover:text-blue-600 transition-colors">{pct}%</span>
                          <span className="text-xs text-slate-500">₦{(pendingJob.amount * pct / 100).toLocaleString()}</span>
                       </button>
                    ))}
                 </div>

                 <button 
                    onClick={() => setPendingJob(null)}
                    className="w-full py-3 text-slate-500 font-medium hover:text-slate-700"
                 >
                    {t(lang, 'skip')}
                 </button>
              </div>
           </div>
        )}

      </main>
    </div>
  );
};

export default App;
