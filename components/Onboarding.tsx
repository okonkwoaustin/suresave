import React, { useState } from 'react';
import { User, Language } from '../types';
import { ChevronRight, PiggyBank, Briefcase, TrendingUp } from 'lucide-react';

interface OnboardingProps {
  user: User;
  lang: Language;
  onComplete: () => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ user, lang, onComplete }) => {
  const [step, setStep] = useState(0);

  const steps = [
    {
      title: `Welcome, ${user.name}!`,
      desc: "SureSave helps you track your gigs, save money effortlessly, and reach your financial goals.",
      icon: <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mb-6"><TrendingUp size={40} /></div>
    },
    {
      title: "Log Your Gigs",
      desc: "Keep a record of every job you do. Know who paid you, when, and how much.",
      icon: <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6"><Briefcase size={40} /></div>
    },
    {
      title: "Save Automatically",
      desc: "Set aside a percentage of your earnings instantly towards your goals.",
      icon: <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 mb-6"><PiggyBank size={40} /></div>
    }
  ];

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="fixed inset-0 bg-white z-[100] flex flex-col items-center justify-center p-6">
       <div className="max-w-sm w-full text-center">
          <div className="flex justify-center animate-fade-in">
             {steps[step].icon}
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-4 animate-fade-in">{steps[step].title}</h2>
          <p className="text-slate-500 mb-8 leading-relaxed animate-fade-in">
            {steps[step].desc}
          </p>
          
          <div className="flex justify-center gap-2 mb-8">
            {steps.map((_, i) => (
              <div 
                key={i} 
                className={`h-2 rounded-full transition-all duration-300 ${i === step ? 'w-8 bg-blue-600' : 'w-2 bg-slate-200'}`} 
              />
            ))}
          </div>

          <button 
             onClick={handleNext}
             className="w-full py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all flex items-center justify-center group"
          >
             {step === steps.length - 1 ? "Get Started" : "Next"}
             <ChevronRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button 
             onClick={onComplete}
             className="mt-4 text-sm text-slate-400 font-medium hover:text-slate-600"
          >
             Skip Tour
          </button>
       </div>
    </div>
  );
};

export default Onboarding;
