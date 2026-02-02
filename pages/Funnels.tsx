
import React, { useState, useRef } from 'react';
import { 
  Plus, 
  ArrowDown, 
  MessageSquare, 
  Clock, 
  Zap, 
  MoreHorizontal,
  Target,
  ArrowRight,
  Filter,
  Trash2,
  ChevronRight,
  Settings2,
  PlayCircle,
  Save,
  Grid3X3,
  MousePointer2,
  Split,
  Tag,
  X
} from 'lucide-react';
import { Funnel, FunnelStep, FunnelStepType } from '../types';

const INITIAL_FUNNEL: Funnel = {
  id: '1',
  name: 'Lead Qualification Funnel',
  description: 'Qualify real estate leads automatically',
  isActive: true,
  steps: [
    {
      id: 'step-1',
      type: 'message',
      title: 'Welcome Message',
      content: 'Hello! Thanks for your interest in our properties. Would you like to see our latest catalog?',
      nextStepId: 'step-2'
    },
    {
      id: 'step-2',
      type: 'question',
      title: 'Interest Check',
      content: 'User response expected',
      branches: [
        { id: 'b1', label: 'Yes/Catalog', targetStepId: 'step-3' },
        { id: 'b2', label: 'No/Just Browsing', targetStepId: 'step-4' }
      ]
    },
    {
      id: 'step-3',
      type: 'action',
      title: 'Send Catalog',
      content: 'System sends PDF catalog and tags as "Hot Lead"',
      nextStepId: null
    },
    {
      id: 'step-4',
      type: 'message',
      title: 'Polite Follow-up',
      content: "No problem! We're here whenever you're ready. Have a great day!",
      nextStepId: null
    }
  ]
};

const StepIcon = ({ type }: { type: FunnelStepType }) => {
  switch (type) {
    case 'message': return <MessageSquare size={18} className="text-blue-500" />;
    case 'question': return <Zap size={18} className="text-amber-500" />;
    case 'condition': return <Split size={18} className="text-purple-500" />;
    case 'wait': return <Clock size={18} className="text-slate-500" />;
    case 'action': return <Tag size={18} className="text-emerald-500" />;
    default: return <Target size={18} />;
  }
};

const Funnels: React.FC = () => {
  const [funnel, setFunnel] = useState<Funnel>(INITIAL_FUNNEL);
  const [selectedStepId, setSelectedStepId] = useState<string | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);

  const selectedStep = funnel.steps.find(s => s.id === selectedStepId);

  const addStep = (type: FunnelStepType) => {
    const newId = `step-${Date.now()}`;
    const newStep: FunnelStep = {
      id: newId,
      type,
      title: `New ${type.charAt(0).toUpperCase() + type.slice(1)}`,
      content: 'Click to edit content...',
      nextStepId: null,
      branches: type === 'question' ? [{ id: `b-${Date.now()}`, label: 'Option 1', targetStepId: null }] : undefined
    };

    setFunnel(prev => ({
      ...prev,
      steps: [...prev.steps, newStep]
    }));
    setSelectedStepId(newId);
    setIsEditorOpen(true);
  };

  const deleteStep = (id: string) => {
    setFunnel(prev => ({
      ...prev,
      steps: prev.steps.filter(s => s.id !== id).map(s => ({
        ...s,
        nextStepId: s.nextStepId === id ? null : s.nextStepId,
        branches: s.branches?.map(b => b.targetStepId === id ? { ...b, targetStepId: null } : b)
      }))
    }));
    if (selectedStepId === id) setIsEditorOpen(false);
  };

  const updateStep = (id: string, updates: Partial<FunnelStep>) => {
    setFunnel(prev => ({
      ...prev,
      steps: prev.steps.map(s => s.id === id ? { ...s, ...updates } : s)
    }));
  };

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col space-y-4 animate-in fade-in duration-500">
      {/* Header Bar */}
      <div className="flex items-center justify-between shrink-0">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
            <Filter size={24} className="text-indigo-600" />
            {funnel.name}
          </h2>
          <p className="text-slate-500 text-sm">{funnel.description}</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-all">
            <PlayCircle size={18} /> Test Flow
          </button>
          <button className="flex items-center gap-2 px-5 py-2 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100">
            <Save size={18} /> Save Changes
          </button>
        </div>
      </div>

      <div className="flex-1 flex gap-6 min-h-0 overflow-hidden relative">
        {/* Visual Builder Canvas */}
        <div className="flex-1 bg-slate-50 border-2 border-dashed border-slate-200 rounded-[40px] overflow-auto relative p-12 scrollbar-hide">
          {/* Subtle Grid Background */}
          <div className="absolute inset-0 pointer-events-none opacity-[0.03]" 
               style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }} 
          />
          
          <div className="relative flex flex-col items-center gap-12 min-w-max pb-32">
            {funnel.steps.map((step, index) => (
              <React.Fragment key={step.id}>
                {/* Node Card */}
                <div 
                  onClick={() => {
                    setSelectedStepId(step.id);
                    setIsEditorOpen(true);
                  }}
                  className={`relative w-72 bg-white rounded-3xl p-5 border-2 transition-all cursor-pointer group shadow-sm hover:shadow-xl ${
                    selectedStepId === step.id ? 'border-indigo-500 ring-4 ring-indigo-50' : 'border-slate-100 hover:border-indigo-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className={`p-1.5 rounded-lg bg-slate-50`}>
                        <StepIcon type={step.type} />
                      </div>
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{step.type}</span>
                    </div>
                    <button 
                      onClick={(e) => { e.stopPropagation(); deleteStep(step.id); }}
                      className="p-1.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  
                  <h4 className="font-bold text-slate-800 mb-1">{step.title}</h4>
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {step.content}
                  </p>

                  {/* Branch Indicators for Question types */}
                  {step.type === 'question' && step.branches && (
                    <div className="mt-4 pt-4 border-t border-slate-50 flex gap-2 overflow-x-auto scrollbar-hide">
                      {step.branches.map(branch => (
                        <div key={branch.id} className="shrink-0 px-2 py-1 bg-indigo-50 text-[10px] font-bold text-indigo-600 rounded-md border border-indigo-100">
                          {branch.label}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Flow Handle (Bottom) */}
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-2 border-indigo-400 rounded-full z-10" />
                </div>

                {/* Connection Line */}
                {index < funnel.steps.length - 1 && (
                  <div className="relative h-12 flex flex-col items-center">
                    <div className="w-0.5 h-full bg-gradient-to-b from-indigo-400 to-indigo-200" />
                    <ArrowDown size={16} className="text-indigo-200 absolute -bottom-2" />
                  </div>
                )}
              </React.Fragment>
            ))}

            {/* Add Step Action */}
            <div className="relative group">
              <div className="flex flex-col items-center gap-3">
                 <div className="w-12 h-12 rounded-full border-2 border-dashed border-slate-300 flex items-center justify-center text-slate-400 group-hover:border-indigo-400 group-hover:text-indigo-400 transition-all cursor-pointer">
                  <Plus size={24} />
                </div>
                <span className="text-sm font-bold text-slate-400 group-hover:text-indigo-500 transition-all">Add Automation Step</span>
              </div>
              
              {/* Add Menu Tooltip */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 bg-white rounded-2xl shadow-2xl border border-slate-100 p-2 hidden group-hover:grid grid-cols-2 gap-1 w-64 z-50">
                <button onClick={() => addStep('message')} className="flex items-center gap-2 p-3 hover:bg-slate-50 rounded-xl transition-all">
                  <MessageSquare size={16} className="text-blue-500" />
                  <div className="text-left">
                    <div className="text-xs font-bold text-slate-800">Message</div>
                    <div className="text-[10px] text-slate-400">Send text/media</div>
                  </div>
                </button>
                <button onClick={() => addStep('question')} className="flex items-center gap-2 p-3 hover:bg-slate-50 rounded-xl transition-all">
                  <Zap size={16} className="text-amber-500" />
                  <div className="text-left">
                    <div className="text-xs font-bold text-slate-800">Question</div>
                    <div className="text-[10px] text-slate-400">Wait for user input</div>
                  </div>
                </button>
                <button onClick={() => addStep('wait')} className="flex items-center gap-2 p-3 hover:bg-slate-50 rounded-xl transition-all">
                  <Clock size={16} className="text-slate-500" />
                  <div className="text-left">
                    <div className="text-xs font-bold text-slate-800">Delay</div>
                    <div className="text-[10px] text-slate-400">Wait before next</div>
                  </div>
                </button>
                <button onClick={() => addStep('action')} className="flex items-center gap-2 p-3 hover:bg-slate-50 rounded-xl transition-all">
                  <Tag size={16} className="text-emerald-500" />
                  <div className="text-left">
                    <div className="text-xs font-bold text-slate-800">Action</div>
                    <div className="text-[10px] text-slate-400">Add tags/CRM event</div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Side Editor Panel */}
        {isEditorOpen && selectedStep && (
          <div className="w-80 bg-white border border-slate-200 rounded-[40px] shadow-2xl flex flex-col min-w-0 overflow-hidden shrink-0 animate-in slide-in-from-right duration-300">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-2">
                <Settings2 size={18} className="text-slate-400" />
                <h3 className="font-bold text-slate-800">Step Settings</h3>
              </div>
              <button onClick={() => setIsEditorOpen(false)} className="p-2 hover:bg-white rounded-xl text-slate-400 transition-all">
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div>
                <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest block mb-2">Step Name</label>
                <input 
                  type="text" 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-800 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all"
                  value={selectedStep.title}
                  onChange={(e) => updateStep(selectedStep.id, { title: e.target.value })}
                />
              </div>

              <div>
                <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest block mb-2">Message Content</label>
                <textarea 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-600 h-32 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all resize-none leading-relaxed"
                  value={selectedStep.content}
                  onChange={(e) => updateStep(selectedStep.id, { content: e.target.value })}
                  placeholder="Enter the text your bot will send..."
                />
              </div>

              {selectedStep.type === 'question' && (
                <div className="space-y-4">
                   <div className="flex items-center justify-between">
                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest block">Response Branches</label>
                    <button 
                      onClick={() => {
                        const newBranch = { id: `b-${Date.now()}`, label: 'New Option', targetStepId: null };
                        updateStep(selectedStep.id, { branches: [...(selectedStep.branches || []), newBranch] });
                      }}
                      className="text-xs font-bold text-indigo-600 hover:underline"
                    >
                      + Add Path
                    </button>
                  </div>
                  <div className="space-y-2">
                    {selectedStep.branches?.map((branch, idx) => (
                      <div key={branch.id} className="flex flex-col gap-2 p-3 bg-slate-50 rounded-2xl border border-slate-200">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-slate-400 uppercase">Path {idx + 1}</span>
                          <button 
                            onClick={() => {
                              updateStep(selectedStep.id, { branches: selectedStep.branches?.filter(b => b.id !== branch.id) });
                            }}
                            className="text-red-400 hover:text-red-600 transition-colors"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                        <input 
                          type="text" 
                          placeholder="User says..."
                          className="bg-white border border-slate-200 rounded-lg px-2 py-1.5 text-xs font-bold text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500/20"
                          value={branch.label}
                          onChange={(e) => {
                            const newBranches = [...(selectedStep.branches || [])];
                            newBranches[idx].label = e.target.value;
                            updateStep(selectedStep.id, { branches: newBranches });
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedStep.type === 'wait' && (
                <div>
                   <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest block mb-2">Delay Duration (Seconds)</label>
                   <input 
                    type="number" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-800"
                    placeholder="e.g. 3600 for 1 hour"
                  />
                </div>
              )}
            </div>

            <div className="p-6 bg-slate-50/50 border-t border-slate-100 flex gap-3">
              <button 
                onClick={() => setIsEditorOpen(false)}
                className="flex-1 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
      
      {/* Stats Summary Footer */}
      <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm flex items-center justify-between shrink-0">
        <div className="flex items-center gap-8">
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Conversion Rate</div>
            <div className="text-xl font-black text-slate-800">22.4% <span className="text-emerald-500 text-xs font-bold">↑ 4%</span></div>
          </div>
          <div className="w-px h-10 bg-slate-100" />
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Leads Generated</div>
            <div className="text-xl font-black text-slate-800">1,240</div>
          </div>
          <div className="w-px h-10 bg-slate-100" />
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Bot Sentiment</div>
            <div className="text-xl font-black text-indigo-600">Positive (88%)</div>
          </div>
        </div>
        
        <div className="flex -space-x-3">
          {[1,2,3,4].map(i => (
            <div key={i} className="w-10 h-10 rounded-full border-4 border-white bg-slate-200 bg-cover" 
                 style={{backgroundImage: `url(https://i.pravatar.cc/100?img=${i+10})`}} />
          ))}
          <div className="w-10 h-10 rounded-full border-4 border-white bg-indigo-100 flex items-center justify-center text-[10px] font-bold text-indigo-600">
            +12
          </div>
        </div>
      </div>
    </div>
  );
};

export default Funnels;
