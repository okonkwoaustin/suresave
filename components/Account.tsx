import React from 'react';
import { User } from '../types';
import { User as UserIcon, Mail, Phone, Award } from 'lucide-react';

interface AccountProps {
  user: User;
}

const Account: React.FC<AccountProps> = ({ user }) => {
  return (
    <div className="space-y-6">
       <h2 className="text-2xl font-bold text-slate-800">Account</h2>

       <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center">
          <div className="w-24 h-24 bg-gradient-to-tr from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white text-3xl font-bold mb-4 shadow-lg shadow-blue-200 border-4 border-white">
             {user.name.charAt(0)}
          </div>
          <h3 className="text-xl font-bold text-slate-800">{user.name}</h3>
          <p className="text-slate-500 text-sm">Member since 2024</p>
          <div className="flex gap-2 mt-4">
             <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-bold flex items-center">
                <Award size={12} className="mr-1" /> Gold Saver
             </span>
          </div>
       </div>

       <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-4 border-b border-slate-100 hover:bg-slate-50 transition-colors">
             <div className="flex items-center gap-4">
                <div className="p-2 bg-slate-100 rounded-lg text-slate-600"><UserIcon size={20} /></div>
                <div>
                   <p className="text-xs text-slate-400">Full Name</p>
                   <p className="font-medium text-slate-800">{user.name}</p>
                </div>
             </div>
          </div>
          <div className="p-4 border-b border-slate-100 hover:bg-slate-50 transition-colors">
             <div className="flex items-center gap-4">
                <div className="p-2 bg-slate-100 rounded-lg text-slate-600"><Mail size={20} /></div>
                <div>
                   <p className="text-xs text-slate-400">Email Address</p>
                   <p className="font-medium text-slate-800">{user.email || 'Not provided'}</p>
                </div>
             </div>
          </div>
          <div className="p-4 hover:bg-slate-50 transition-colors">
             <div className="flex items-center gap-4">
                <div className="p-2 bg-slate-100 rounded-lg text-slate-600"><Phone size={20} /></div>
                <div>
                   <p className="text-xs text-slate-400">Phone Number</p>
                   <p className="font-medium text-slate-800">{user.phone || '+234 800 000 0000'}</p>
                </div>
             </div>
          </div>
       </div>

       <button className="w-full py-3 text-red-500 font-medium bg-red-50 rounded-xl hover:bg-red-100 transition-colors">
          Delete Account
       </button>
    </div>
  );
};

export default Account;
