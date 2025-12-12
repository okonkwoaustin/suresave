
export type TransactionType = 'income' | 'expense';
export type Language = 'en' | 'yo' | 'ha' | 'ig';

export interface User {
  name: string;
  email?: string;
  phone?: string;
  language: Language;
  onboardingCompleted: boolean;
  currency: string;
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: TransactionType;
  category: string;
  relatedJobId?: string;
}

export interface Job {
  id: string;
  clientName: string;
  description: string;
  amount: number;
  date: string;
  status: 'completed' | 'pending';
  savedAmount?: number;
  relatedGoalId?: string;
}

export interface Goal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline?: string;
  icon?: string;
  color: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isThinking?: boolean;
}

export type Tab = 'dashboard' | 'jobs' | 'transactions' | 'savings' | 'advisor' | 'settings' | 'help' | 'account';

export const CATEGORIES = [
  'Housing', 'Food', 'Transportation', 'Utilities', 'Insurance', 
  'Medical', 'Saving', 'Personal', 'Entertainment', 'Income', 'Business', 'Other'
];

export const GOAL_ICONS = ['🏠', '🚗', '✈️', '💻', '🎓', '💍', '👶', '☂️', '🏪', '📱'];
export const GOAL_COLORS = ['bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-orange-500', 'bg-pink-500', 'bg-teal-500'];

export const LANGUAGES: {id: Language, label: string}[] = [
  { id: 'en', label: 'English' },
  { id: 'yo', label: 'Yoruba' },
  { id: 'ha', label: 'Hausa' },
  { id: 'ig', label: 'Igbo' },
];
