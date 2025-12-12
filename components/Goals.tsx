import React, { useState } from 'react';
import { Goal, GOAL_ICONS, GOAL_COLORS, Language } from '../types';
import { t } from '../services/translations';
import { Plus, Trash2, CheckCircle, Target } from 'lucide-react';

interface GoalsProps {
  goals: Goal[];
  onAddGoal: (g: Omit<Goal, 'id'>) => void;
  onUpdateGoal: (id: string, amount: number) => void;
  onDeleteGoal: (id: string) => void;
  lang: Language;
}

const Goals: React.FC<GoalsProps> = ({ goals, onAddGoal, onUpdateGoal, onDeleteGoal, lang }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    targetAmount: '',
    currentAmount: '',
    deadline: '',
    icon: GOAL_ICONS[0],
    color: GOAL_COLORS[0]
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.targetAmount) return;

    onAddGoal({
      name: formData.name,
      targetAmount: parseFloat(formData.targetAmount),
      currentAmount: parseFloat(formData.currentAmount) || 0,
      deadline: formData.deadline,
      icon: formData.icon,
      color: formData.color
    });

    setFormData({
      name: '',
      targetAmount: '',
      currentAmount: '',
      deadline: '',
      icon: GOAL_ICONS[0],
      color: GOAL_COLORS[0]
    });
    setIsAdding(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">{t(lang, 'savings')}</h2>
          <p className="text-slate-500 text-sm">Visualize and track your financial targets</p>
        </div>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
        >
          <Plus size={18} className="mr-2" />
          New Goal
        </button>
      </div>

      {isAdding && (
        <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-100 animate-fade-in">
           <form onSubmit={handleSubmit} className="space-y-4">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Goal Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    className="w-full p-2 border border-slate-200 rounded-lg"
                    placeholder="e.g. New Shop"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Target Amount (₦)</label>
                  <input
                    type="number"
                    value={formData.targetAmount}
                    onChange={e => setFormData({...formData, targetAmount: e.target.value})}
                    className="w-full p-2 border border-slate-200 rounded-lg"
                    placeholder="50000"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Current Savings (₦)</label>
                  <input
                    type="number"
                    value={formData.currentAmount}
                    onChange={e => setFormData({...formData, currentAmount: e.target.value})}
                    className="w-full p-2 border border-slate-200 rounded-lg"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Target Date (Optional)</label>
                  <input
                    type="date"
                    value={formData.deadline}
                    onChange={e => setFormData({...formData, deadline: e.target.value})}
                    className="w-full p-2 border border-slate-200 rounded-lg"
                  />
                </div>
             </div>

             <div>
                <label className="block text-xs font-medium text-slate-500 mb-2">Icon & Color</label>
                <div className="flex flex-wrap gap-4 items-center">
                  <div className="flex gap-2">
                    {GOAL_ICONS.map(icon => (
                      <button
                        key={icon}
                        type="button"
                        onClick={() => setFormData({...formData, icon})}
                        className={`w-8 h-8 flex items-center justify-center rounded-full border ${formData.icon === icon ? 'border-blue-500 bg-blue-50' : 'border-slate-200'}`}
                      >
                        {icon}
                      </button>
                    ))}
                  </div>
                  <div className="w-px h-8 bg-slate-200"></div>
                  <div className="flex gap-2">
                    {GOAL_COLORS.map(color => (
                      <button
                        key={color}
                        type="button"
                        onClick={() => setFormData({...formData, color})}
                        className={`w-6 h-6 rounded-full ${color} ${formData.color === color ? 'ring-2 ring-offset-2 ring-slate-400' : ''}`}
                      />
                    ))}
                  </div>
                </div>
             </div>

             <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAdding(false)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-50 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Create Goal
                </button>
             </div>
           </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {goals.map(goal => {
          const progress = goal.targetAmount > 0 ? Math.min((goal.currentAmount / goal.targetAmount) * 100, 100) : 0;
          return (
            <div key={goal.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between group hover:shadow-md transition-all">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className={`w-12 h-12 rounded-xl ${goal.color} bg-opacity-10 flex items-center justify-center text-2xl`}>
                    {goal.icon}
                  </div>
                  <button 
                    onClick={() => onDeleteGoal(goal.id)}
                    className="text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
                <h3 className="font-bold text-slate-800 text-lg mb-1">{goal.name}</h3>
                <div className="flex justify-between text-sm mb-4">
                  <span className="text-slate-500">Target: ₦{goal.targetAmount.toLocaleString()}</span>
                  {goal.deadline && (
                    <span className="text-slate-400 text-xs bg-slate-100 px-2 py-1 rounded-full">{new Date(goal.deadline).toLocaleDateString()}</span>
                  )}
                </div>
              </div>
              
              <div>
                <div className="flex justify-between text-sm font-semibold mb-2">
                  <span className="text-slate-700">₦{goal.currentAmount.toLocaleString()}</span>
                  <span className="text-blue-600">{Math.round(progress)}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5 mb-4 overflow-hidden">
                  <div 
                    className={`h-2.5 rounded-full ${goal.color} transition-all duration-1000`} 
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                
                <div className="flex gap-2">
                   <button 
                     onClick={() => {
                        const amount = prompt("Amount to add (₦):", "1000");
                        if (amount) onUpdateGoal(goal.id, parseFloat(amount));
                     }}
                     className="flex-1 py-2 text-xs font-medium text-slate-600 bg-slate-50 hover:bg-slate-100 rounded-lg border border-slate-200 transition-colors"
                   >
                     + Add Funds
                   </button>
                </div>
              </div>
            </div>
          );
        })}
        
        {goals.length === 0 && !isAdding && (
           <div className="col-span-full py-12 text-center border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
             <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
               <Target size={32} />
             </div>
             <h3 className="text-lg font-medium text-slate-700 mb-2">No goals set yet</h3>
             <p className="text-slate-500 mb-6 max-w-sm mx-auto">Start saving for your shop or future needs by creating your first goal.</p>
             <button 
               onClick={() => setIsAdding(true)}
               className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
             >
               Create First Goal
             </button>
           </div>
        )}
      </div>
    </div>
  );
};

export default Goals;
