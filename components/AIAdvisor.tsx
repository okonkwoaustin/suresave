import React, { useState, useRef, useEffect } from 'react';
import { Transaction, Goal, ChatMessage, Language } from '../types';
import { getFinancialAdvice } from '../services/geminiService';
import { t } from '../services/translations';
import { Send, Bot, User, Sparkles } from 'lucide-react';

interface AIAdvisorProps {
  transactions: Transaction[];
  goals: Goal[];
  lang: Language;
}

const AIAdvisor: React.FC<AIAdvisorProps> = ({ transactions, goals, lang }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: "Hello! I'm SureSave AI. I can analyze your spending, suggest budget improvements, or help you plan for your goals. What's on your mind?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    const langName = { en: 'English', yo: 'Yoruba', ha: 'Hausa', ig: 'Igbo' }[lang];
    const responseText = await getFinancialAdvice(userMsg.text, transactions, goals, langName);

    const botMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'model',
      text: responseText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, botMsg]);
    setIsTyping(false);
  };

  const suggestions = [
    "Analyze my spending this month",
    "How can I save more for my goals?",
    "Am I spending too much on food?",
    "Suggest a budget plan"
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
        <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-lg shadow-indigo-200">
                <Sparkles size={20} />
            </div>
            <div>
                <h2 className="font-bold text-slate-800">{t(lang, 'advisor')}</h2>
                <p className="text-xs text-slate-500 flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-1"></span>
                    Powered by Gemini
                </p>
            </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/30">
        {messages.map(msg => (
          <div 
            key={msg.id} 
            className={`flex w-full ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex max-w-[85%] md:max-w-[70%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'} items-start gap-3`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'user' ? 'bg-slate-200 text-slate-600' : 'bg-indigo-100 text-indigo-600'}`}>
                    {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                </div>
                <div className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                    msg.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-tr-none' 
                    : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none'
                }`}>
                    <div className="markdown-body whitespace-pre-wrap">{msg.text}</div>
                    <span className={`text-[10px] block mt-2 opacity-70 ${msg.role === 'user' ? 'text-blue-100' : 'text-slate-400'}`}>
                        {msg.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </span>
                </div>
            </div>
          </div>
        ))}
        {isTyping && (
           <div className="flex justify-start w-full">
               <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center">
                       <Bot size={16} />
                   </div>
                   <div className="bg-white border border-slate-100 p-4 rounded-2xl rounded-tl-none shadow-sm flex space-x-1">
                       <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"></div>
                       <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-100"></div>
                       <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-200"></div>
                   </div>
               </div>
           </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-slate-100 bg-white">
        {messages.length < 3 && (
            <div className="flex gap-2 mb-4 overflow-x-auto pb-2 scrollbar-hide">
                {suggestions.map((s, i) => (
                    <button
                        key={i}
                        onClick={() => { setInput(s); setTimeout(() => handleSend(), 0); }}
                        className="px-3 py-1.5 bg-slate-50 text-slate-600 text-xs rounded-full border border-slate-200 hover:bg-slate-100 hover:border-blue-300 transition-colors whitespace-nowrap"
                    >
                        {s}
                    </button>
                ))}
            </div>
        )}
        <form onSubmit={handleSend} className="flex gap-2 items-center relative">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Ask about your finances..."
            className="flex-1 p-3 pr-12 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
            disabled={isTyping}
          />
          <button 
            type="submit"
            disabled={!input.trim() || isTyping}
            className="absolute right-2 p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default AIAdvisor;
