
import React, { useState } from 'react';
import { Job, Goal, Language } from '../types';
import { t } from '../services/translations';
import { Plus, Search, Calendar, User, Briefcase, ArrowRight, Wallet, Target } from 'lucide-react';

interface JobsProps {
  jobs: Job[];
  goals: Goal[];
  onAddJob: (job: Omit<Job, 'id' | 'status'>) => void;
  lang: Language;
}

type JobTab = 'log' | 'linked';

const Jobs: React.FC<JobsProps> = ({ jobs, goals, onAddJob, lang }) => {
  const [activeTab, setActiveTab] = useState<JobTab>('log');
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    clientName: '',
    description: '',
    amount: '',
    date: new Date().toISOString().split('T')[0]
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.clientName || !formData.amount) return;

    onAddJob({
      clientName: formData.clientName,
      description: formData.description,
      amount: parseFloat(formData.amount),
      date: formData.date
    });

    setFormData({
      clientName: '',
      description: '',
      amount: '',
      date: new Date().toISOString().split('T')[0]
    });
    setIsAdding(false);
  };

  const getGoalInfo = (goalId?: string) => {
    if (!goalId) return null;
    return goals.find(g => g.id === goalId);
  };

  const savedJobs = jobs.filter(j => j.savedAmount && j.savedAmount > 0);
  const totalSavedFromJobs = savedJobs.reduce((sum, j) => sum + (j.savedAmount || 0), 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
           <h2 className="text-2xl font-bold text-slate-800">{t(lang, 'jobs')}</h2>
           <p className="text-slate-500 text-sm">Track your gigs and earnings</p>
        </div>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
        >
          <Plus size={18} className="mr-2" />
          {t(lang, 'add_job')}
        </button>
      </div>

      {isAdding && (
        <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-100 animate-fade-in">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">{t(lang, 'client_name')}</label>
                <input
                  type="text"
                  value={formData.clientName}
                  onChange={e => setFormData({...formData, clientName: e.target.value})}
                  className="w-full p-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="e.g. Mama Tobi Shop"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">{t(lang, 'amount')} (₦)</label>
                <input
                  type="number"
                  value={formData.amount}
                  onChange={e => setFormData({...formData, amount: e.target.value})}
                  className="w-full p-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="5000"
                  required
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-slate-500 mb-1">Description (Optional)</label>
                <input
                  type="text"
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  className="w-full p-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="e.g. Fixed electrical wiring"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">{t(lang, 'date')}</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={e => setFormData({...formData, date: e.target.value})}
                  className="w-full p-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  required
                />
              </div>
            </div>

            <div className="flex gap-2 pt-2">
               <button type="submit" className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700">Save Job</button>
               <button type="button" onClick={() => setIsAdding(false)} className="px-6 py-2 border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-600">Cancel</button>
            </div>
          </form>
        </div>
      )}

      {/* Tabs */}
      <div className="bg-white p-1 rounded-xl border border-slate-200 inline-flex w-full md:w-auto">
         <button
            onClick={() => setActiveTab('log')}
            className={`flex-1 md:flex-none px-6 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'log' ? 'bg-slate-100 text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
         >
            {t(lang, 'job_log')}
         </button>
         <button
            onClick={() => setActiveTab('linked')}
            className={`flex-1 md:flex-none px-6 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'linked' ? 'bg-slate-100 text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
         >
            {t(lang, 'goal_updates')}
         </button>
      </div>

      <div className="grid gap-4">
         {activeTab === 'log' ? (
            jobs.length > 0 ? (
               jobs.sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map(job => {
                  const goal = getGoalInfo(job.relatedGoalId);
                  return (
                     <div key={job.id} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex flex-col md:flex-row md:items-center justify-between hover:shadow-md transition-shadow gap-4">
                        <div className="flex items-center gap-4">
                           <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                              <User size={20} />
                           </div>
                           <div>
                              <h3 className="font-bold text-slate-800">{job.clientName}</h3>
                              <p className="text-xs text-slate-500 flex items-center gap-1 flex-wrap">
                                 <Calendar size={12} /> {new Date(job.date).toLocaleDateString()}
                                 {job.description && <span className="hidden md:inline">• {job.description}</span>}
                              </p>
                           </div>
                        </div>
                        
                        <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto border-t md:border-t-0 pt-4 md:pt-0 border-slate-50">
                           <div className="text-right">
                              <p className="text-xs text-slate-400 uppercase tracking-wide">Earned</p>
                              <p className="font-bold text-slate-800 text-lg">₦{job.amount.toLocaleString()}</p>
                           </div>
                           
                           {job.savedAmount && job.savedAmount > 0 && (
                              <div className="text-right pl-6 border-l border-slate-100">
                                 <p className="text-xs text-green-600 font-medium uppercase tracking-wide flex items-center justify-end gap-1">
                                    Saved <ArrowRight size={10} />
                                 </p>
                                 <p className="font-bold text-green-600">₦{job.savedAmount.toLocaleString()}</p>
                                 {goal && (
                                    <div className="flex items-center justify-end gap-1 mt-1">
                                       <span className="text-[10px] bg-slate-100 px-2 py-0.5 rounded-full text-slate-600 flex items-center truncate max-w-[120px]">
                                          {goal.icon} {goal.name}
                                       </span>
                                    </div>
                                 )}
                              </div>
                           )}
                        </div>
                     </div>
                  );
               })
            ) : (
               <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-slate-200">
                  <div className="w-16 h-16 bg-slate-50 text-slate-300 rounded-full flex items-center justify-center mx-auto mb-4">
                     <Briefcase size={32} />
                  </div>
                  <p className="text-slate-500">No jobs recorded yet.</p>
               </div>
            )
         ) : (
            // Linked Tab View
            <div className="space-y-6">
               <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 text-white shadow-lg">
                  <div className="flex items-center gap-4">
                     <div className="p-3 bg-white/20 rounded-xl">
                        <Wallet size={24} />
                     </div>
                     <div>
                        <p className="text-blue-100 text-sm font-medium">{t(lang, 'total_job_savings')}</p>
                        <h3 className="text-3xl font-bold">₦{totalSavedFromJobs.toLocaleString()}</h3>
                     </div>
                  </div>
               </div>

               <div className="grid gap-3">
                  {savedJobs.length > 0 ? (
                     savedJobs.sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map(job => {
                        const goal = getGoalInfo(job.relatedGoalId);
                        if (!goal) return null;
                        return (
                           <div key={job.id} className="bg-white p-4 rounded-xl border border-slate-100 flex items-center justify-between hover:border-blue-200 transition-colors">
                              <div className="flex items-center gap-3">
                                 <div className="w-10 h-10 rounded-lg bg-green-50 text-green-600 flex items-center justify-center font-bold text-xs shrink-0">
                                    {Math.round((job.savedAmount! / job.amount) * 100)}%
                                 </div>
                                 <div>
                                    <h4 className="font-bold text-slate-800 text-sm">{job.clientName}</h4>
                                    <p className="text-xs text-slate-400">{new Date(job.date).toLocaleDateString()}</p>
                                 </div>
                              </div>
                              
                              <div className="flex items-center gap-3">
                                 <ArrowRight size={16} className="text-slate-300" />
                                 <div className={`pl-3 border-l border-slate-100`}>
                                    <div className="flex items-center gap-2 justify-end">
                                       <span className="font-bold text-slate-800">₦{job.savedAmount?.toLocaleString()}</span>
                                    </div>
                                    <div className="flex items-center gap-1 justify-end mt-1 text-xs text-slate-500">
                                       <span className="w-4 h-4 rounded-full bg-slate-100 flex items-center justify-center text-[10px]">{goal.icon}</span>
                                       <span className="truncate max-w-[100px]">{goal.name}</span>
                                    </div>
                                 </div>
                              </div>
                           </div>
                        );
                     })
                  ) : (
                     <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-slate-200">
                        <div className="w-16 h-16 bg-slate-50 text-slate-300 rounded-full flex items-center justify-center mx-auto mb-4">
                           <Target size={32} />
                        </div>
                        <p className="text-slate-500">{t(lang, 'no_savings_yet')}</p>
                     </div>
                  )}
               </div>
            </div>
         )}
      </div>
    </div>
  );
};

export default Jobs;
