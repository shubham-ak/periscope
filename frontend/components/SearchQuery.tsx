import React, { useState } from 'react';
import { Search, Sparkles, Terminal, Play, History, Loader2 } from 'lucide-react';
import { gemini } from '../services/gemini';

export const SearchQuery: React.FC = () => {
  const [query, setQuery] = useState('');
  const [naturalIntent, setNaturalIntent] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateQuery = async () => {
    if (!naturalIntent) return;
    setIsGenerating(true);
    const generated = await gemini.suggestQuery(naturalIntent);
    setQuery(generated || "");
    setIsGenerating(false);
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="bg-white border border-border rounded-2xl p-8 space-y-8 shadow-sm">
        <div className="flex items-center justify-between">
           <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl border border-blue-100">
                <Sparkles size={20} />
              </div>
              <div>
                <span className="text-sm font-black uppercase tracking-[0.1em] text-slate-900">AI Intent Orchestrator</span>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Transform human language into security logic</p>
              </div>
           </div>
           <button className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-blue-600 transition-colors flex items-center gap-2 group">
             <History size={16} className="group-hover:rotate-[-45deg] transition-transform" /> View Query Vault
           </button>
        </div>
        <div className="flex gap-4">
          <input 
            type="text" 
            value={naturalIntent}
            onChange={(e) => setNaturalIntent(e.target.value)}
            placeholder="e.g. Find all LSASS memory access events from unsigned binaries in last hour" 
            className="flex-1 bg-slate-50 border border-slate-200 px-6 py-4.5 rounded-[1.5rem] text-sm font-bold outline-none focus:ring-2 ring-blue-600/10 transition-all shadow-inner text-slate-800"
          />
          <button 
            onClick={handleGenerateQuery}
            disabled={isGenerating}
            className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4.5 rounded-[1.5rem] text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-blue-600/20 transition-all flex items-center gap-3 disabled:opacity-50 active:scale-95"
          >
            {isGenerating ? <Loader2 size={20} className="animate-spin" /> : <Sparkles size={20} />}
            Compose Logic
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col min-h-0 bg-white border border-border rounded-[2rem] overflow-hidden shadow-sm">
        <div className="p-5 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-4 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">
            <Terminal size={18} className="text-blue-600" /> Unified Query Editor
          </div>
          <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-3 transition-all shadow-xl shadow-emerald-100">
            <Play size={16} fill="white" /> Execute Analysis
          </button>
        </div>
        <textarea 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 w-full bg-slate-50/20 p-10 text-blue-600 font-mono text-sm resize-none outline-none leading-relaxed placeholder:text-slate-200"
          placeholder="// Structure your KQL, SQL, or Periscope Unified Query logic here..."
        />
      </div>

      <div className="bg-white border border-border rounded-[2rem] overflow-hidden flex flex-col h-80 shadow-sm">
        <div className="p-5 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
          <div className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Live Results Matrix</div>
          <div className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Query Latency: 0ms</div>
        </div>
        <div className="flex-1 flex items-center justify-center flex-col text-slate-400 p-16 text-center">
           <div className="p-8 bg-slate-50 rounded-[2rem] mb-8 border border-slate-100 shadow-inner">
             <Search size={48} className="opacity-10 text-blue-600" />
           </div>
           <p className="text-xs font-black uppercase tracking-[0.3em] text-slate-900">Awaiting Signal Stream</p>
           <p className="text-[10px] max-w-sm mt-4 font-bold text-slate-400 leading-relaxed uppercase tracking-wider">Execute query to pull unified telemetry from endpoint, cloud, and network signal planes.</p>
        </div>
      </div>
    </div>
  );
};