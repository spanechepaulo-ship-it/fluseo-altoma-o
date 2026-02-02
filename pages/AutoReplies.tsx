
import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  MoreHorizontal, 
  Play, 
  Square, 
  Trash2, 
  Edit3,
  MessageCircle,
  BrainCircuit,
  Send,
  Zap
} from 'lucide-react';
import { getAIAutoReply } from '../services/geminiService';

const AutoReplies: React.FC = () => {
  const [testInput, setTestInput] = useState('');
  const [testOutput, setTestOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [context, setContext] = useState("We are an electronic store called Elite Tech. We sell iPhones, MacBooks, and accessories. We offer free shipping for orders over $100.");

  const handleTest = async () => {
    if (!testInput) return;
    setIsLoading(true);
    const reply = await getAIAutoReply(testInput, context);
    setTestOutput(reply);
    setIsLoading(false);
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">AI Auto-Replies</h2>
          <p className="text-slate-500">Intelligent responses powered by Gemini AI</p>
        </div>
        <button className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2 hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100">
          <Plus size={20} /> Create New Agent
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
                  <BrainCircuit size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">Business Knowledge Base</h3>
                  <p className="text-xs text-slate-500">Train your bot with company specific info</p>
                </div>
              </div>
            </div>
            <div className="p-6">
              <textarea 
                className="w-full h-40 p-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-sm leading-relaxed"
                placeholder="Describe your products, prices, return policies, and business hours..."
                value={context}
                onChange={(e) => setContext(e.target.value)}
              />
              <div className="flex justify-end mt-4">
                <button className="text-indigo-600 text-sm font-bold hover:underline">Sync to all active bots</button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-slate-800">Active Agents</h3>
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search agents..." 
                  className="pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>
            </div>
            <div className="divide-y divide-slate-50">
              {[
                { name: 'Sales Assistant', trigger: 'Pricing & Availability', status: 'Active', color: 'bg-emerald-500' },
                { name: 'Support Bot', trigger: 'Technical Issues', status: 'Active', color: 'bg-emerald-500' },
                { name: 'After-Hours', trigger: 'All (Off-schedule)', status: 'Paused', color: 'bg-slate-300' },
              ].map((agent, i) => (
                <div key={i} className="p-4 flex items-center justify-between hover:bg-slate-50/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                      <MessageCircle size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm">{agent.name}</h4>
                      <p className="text-xs text-slate-500">Trigger: {agent.trigger}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${agent.color}`} />
                      <span className="text-xs font-semibold text-slate-600">{agent.status}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all">
                        <Edit3 size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-xl shadow-slate-200 sticky top-24">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <Zap size={20} className="text-indigo-400" />
              Live Bot Tester
            </h3>
            
            <div className="space-y-4 mb-6 max-h-[400px] overflow-auto scrollbar-hide">
              {testOutput && (
                <div className="flex flex-col gap-4">
                   <div className="bg-slate-800 p-3 rounded-2xl rounded-tr-none self-end max-w-[80%]">
                    <p className="text-sm opacity-80">{testInput}</p>
                  </div>
                  <div className="bg-indigo-600 p-3 rounded-2xl rounded-tl-none self-start max-w-[80%]">
                    <p className="text-sm leading-relaxed">{testOutput}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="relative">
              <input 
                type="text" 
                placeholder="Type a message as a customer..." 
                className="w-full bg-white/10 border border-white/20 rounded-2xl py-3 px-4 text-sm outline-none focus:ring-2 focus:ring-indigo-500 transition-all pr-12"
                value={testInput}
                onChange={(e) => setTestInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleTest()}
              />
              <button 
                onClick={handleTest}
                disabled={isLoading}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-indigo-500 hover:bg-indigo-400 rounded-xl text-white transition-all disabled:opacity-50"
              >
                {isLoading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Send size={18} />}
              </button>
            </div>
            <p className="text-[10px] text-white/40 mt-4 text-center">
              Testing will use your Gemini API credit
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AutoReplies;
