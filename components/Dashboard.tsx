
import React, { useMemo } from 'react';
import { Transaction, Goal, Job, Language, User } from '../types';
import { t } from '../services/translations';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { Wallet, TrendingUp, TrendingDown, Target, Share2, Hand } from 'lucide-react';

interface DashboardProps {
  transactions: Transaction[];
  goals: Goal[];
  jobs: Job[];
  lang: Language;
  user: User;
}

const Dashboard: React.FC<DashboardProps> = ({ transactions, goals, jobs, lang, user }) => {
  
  const stats = useMemo(() => {
    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const totalExpenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const balance = totalIncome - totalExpenses;

    const totalSaved = goals.reduce((sum, g) => sum + g.currentAmount, 0);
    const totalGoalTarget = goals.reduce((sum, g) => sum + g.targetAmount, 0);
    const goalProgress = totalGoalTarget > 0 ? (totalSaved / totalGoalTarget) * 100 : 0;

    return { totalIncome, totalExpenses, balance, totalSaved, goalProgress };
  }, [transactions, goals]);

  const expenseByCategory = useMemo(() => {
    const data: Record<string, number> = {};
    transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        data[t.category] = (data[t.category] || 0) + t.amount;
      });
    
    return Object.entries(data).map(([name, value]) => ({ name, value }));
  }, [transactions]);

  const recentActivity = useMemo(() => {
    return [...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5);
  }, [transactions]);

  const formatCurrency = (amount: number) => `₦${amount.toLocaleString()}`;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'SureSave Milestone',
        text: `I've saved ${formatCurrency(stats.totalSaved)} on SureSave! #SureSave #FinancialGoals`,
        url: 'https://suresave.netlify.app'
      }).catch(console.error);
    } else {
      alert("Sharing is not supported on this browser/device, but great job!");
    }
  };

  const firstName = user.name.split(' ')[0];

  return (
    <div className="space-y-6 animate-fade-in pb-20">
      {/* Welcome Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-2">
           Welcome, {firstName}! <span className="text-2xl animate-pulse">👋</span>
        </h1>
        <p className="text-slate-500">Here's what's happening with your money today.</p>
      </div>

      {/* Welcome Banner / Milestone */}
      {stats.goalProgress > 20 && (
         <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-6 text-white flex justify-between items-center shadow-lg">
           <div>
             <h3 className="font-bold text-lg mb-1">🎉 Way to go, {firstName}!</h3>
             <p className="text-sm opacity-90">You've reached {Math.round(stats.goalProgress)}% of your savings goals.</p>
           </div>
           <button 
             onClick={handleShare}
             className="bg-white/20 hover:bg-white/30 p-2 rounded-full transition-colors"
           >
             <Share2 size={20} />
           </button>
         </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center space-x-4">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-full">
            <Wallet size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">{t(lang, 'total_balance')}</p>
            <h3 className="text-2xl font-bold text-slate-800">{formatCurrency(stats.balance)}</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center space-x-4">
          <div className="p-3 bg-green-100 text-green-600 rounded-full">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">{t(lang, 'income')}</p>
            <h3 className="text-2xl font-bold text-slate-800">+{formatCurrency(stats.totalIncome)}</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center space-x-4">
          <div className="p-3 bg-red-100 text-red-600 rounded-full">
            <TrendingDown size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">{t(lang, 'expenses')}</p>
            <h3 className="text-2xl font-bold text-slate-800">-{formatCurrency(stats.totalExpenses)}</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center space-x-4">
          <div className="p-3 bg-purple-100 text-purple-600 rounded-full">
            <Target size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">{t(lang, 'goal_progress')}</p>
            <h3 className="text-2xl font-bold text-slate-800">{Math.round(stats.goalProgress)}%</h3>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Charts Section */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Spending Analysis</h3>
          <div className="h-64 w-full">
            {expenseByCategory.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={expenseByCategory} layout="vertical" margin={{ left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" width={100} tick={{fontSize: 12}} />
                  <Tooltip 
                    cursor={{fill: 'transparent'}}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    formatter={(value: number) => formatCurrency(value)}
                  />
                  <Bar dataKey="value" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={20} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-slate-400">
                No expense data available
              </div>
            )}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-4">{t(lang, 'recent_activity')}</h3>
          <div className="space-y-4">
            {recentActivity.length > 0 ? (
              recentActivity.map(t => (
                <div key={t.id} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-lg transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className={`w-2 h-2 rounded-full ${t.type === 'income' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800 line-clamp-1">{t.description}</p>
                      <p className="text-xs text-slate-500">{t.category} • {new Date(t.date).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <span className={`text-sm font-bold whitespace-nowrap ${t.type === 'income' ? 'text-green-600' : 'text-slate-800'}`}>
                    {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-slate-400 text-sm text-center py-8">No transactions yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
