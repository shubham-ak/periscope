import React, { useState } from 'react';
import { Rule } from '../types';
import { SEVERITY_COLORS } from '../constants';
import { 
  FileCode, 
  Plus, 
  Search, 
  ShieldCheck, 
  Save, 
  Rocket,
  Play,
  X,
  Check,
  AlertCircle,
  Trash2,
  Code2,
  Terminal,
  ChevronRight,
  Loader2
} from 'lucide-react';

const MOCK_RULES: Rule[] = [
  { 
    id: 'RULE-WASM-001', 
    name: 'Advanced Powershell Monitor', 
    description: 'Detects encoded commands and obfuscated IEX calls in PowerShell processes using entropy analysis.',
    severity: 'CRITICAL', 
    enabled: true, 
    wasm_code: '(module\n  (import "env" "log_event" (func $log (param i32 i32)))\n  (func $evaluate (param $proc_id i32)\n    ;; Check for suspicious string patterns in command line\n    ;; Return 1 if malicious, 0 if benign\n  )\n)'
  },
  { 
    id: 'RULE-WASM-002', 
    name: 'Kernel Hook Detection Engine', 
    description: 'Monitors the System Service Descriptor Table (SSDT) for unauthorized modifications and redirection.',
    severity: 'CRITICAL', 
    enabled: true, 
    wasm_code: ';; Native WASM Binary Interface\n;; Monitoring SSDT and IDT modifications\n(export "check_kernel_integrity" (func $check))'
  },
  { 
    id: 'RULE-WASM-003', 
    name: 'DNS Tunneling Discovery', 
    description: 'Analyzes outbound DNS queries for high-entropy subdomains typical of C2 exfiltration techniques.',
    severity: 'MEDIUM', 
    enabled: false, 
    wasm_code: ';; Entropy analysis for DNS query strings\n(func $calc_entropy (param $ptr i32) (result f32)\n  ;; WASM SIMD optimized calculation\n)'
  },
  { 
    id: 'RULE-WASM-004', 
    name: 'Lsass Memory Protection Pro', 
    description: 'Prevents unauthorized memory read requests to the LSASS process from non-system signed binaries.',
    severity: 'HIGH', 
    enabled: true, 
    wasm_code: ';; Monitoring memory access patterns for LSASS\n(func $intercept_read (param $pid i32) (result i32)\n  ;; Logic to block ReadProcessMemory from untrusted sources\n)'
  },
];

export const PolicyEditor: React.FC = () => {
  const [rules, setRules] = useState<Rule[]>(MOCK_RULES);
  const [selectedRule, setSelectedRule] = useState<Rule | null>(MOCK_RULES[0]);
  const [isPublishing, setIsPublishing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Create Rule Modal State
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newRule, setNewRule] = useState<Rule>({
    id: `RULE-WASM-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
    name: '',
    description: '',
    severity: 'MEDIUM',
    enabled: true,
    wasm_code: '(module\n  (func $evaluate (result i32)\n    ;; Logic goes here\n    i32.const 0\n  )\n)'
  });

  const toggleRuleEnabled = (id: string) => {
    setRules(prev => prev.map(r => r.id === id ? { ...r, enabled: !r.enabled } : r));
    if (selectedRule?.id === id) {
      setSelectedRule(prev => prev ? { ...prev, enabled: !prev.enabled } : null);
    }
  };

  const handlePublish = () => {
    setIsPublishing(true);
    setTimeout(() => {
      setIsPublishing(false);
      alert("Logic fleet-wide synchronization complete.");
    }, 1500);
  };

  const handleCreateRule = (e: React.FormEvent) => {
    e.preventDefault();
    setRules(prev => [newRule, ...prev]);
    setSelectedRule(newRule);
    setIsCreateModalOpen(false);
    setNewRule({
      id: `RULE-WASM-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
      name: '',
      description: '',
      severity: 'MEDIUM',
      enabled: true,
      wasm_code: '(module\n  (func $evaluate (result i32)\n    i32.const 0\n  )\n)'
    });
  };

  const filteredRules = rules.filter(r => 
    r.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    r.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col space-y-5">
      <div className="flex items-center justify-between shrink-0 bg-white p-6 rounded-2xl border border-border shadow-sm">
        <div>
          <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">Detection Logic Orchestrator</h2>
          <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mt-1.5">Governing WASM-based fleet-wide heuristics</p>
        </div>
        <button 
          onClick={() => setIsCreateModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-blue-600/20 flex items-center gap-3 transition-all active:scale-95"
        >
          <Plus size={18} /> Initialize New Rule
        </button>
      </div>

      <div className="flex-1 min-h-0 flex gap-6 overflow-hidden">
        {/* Rule List Panel */}
        <div className="w-[420px] bg-white border border-border rounded-[2rem] flex flex-col overflow-hidden shadow-sm ring-1 ring-black/5">
          <div className="p-6 border-b border-slate-50 bg-slate-50/30">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Query Ruleset..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-slate-200 pl-11 pr-5 py-3.5 rounded-2xl text-xs font-black outline-none focus:ring-2 ring-blue-600/10 transition-all shadow-inner"
              />
            </div>
          </div>
          <div className="flex-1 overflow-auto divide-y divide-slate-50">
            {filteredRules.map(rule => (
              <button
                key={rule.id}
                onClick={() => setSelectedRule(rule)}
                className={`w-full text-left p-6 transition-all hover:bg-slate-50 flex flex-col gap-3 group border-l-[6px] ${
                  selectedRule?.id === rule.id ? 'bg-blue-600/[0.03] border-l-blue-600' : 'border-l-transparent'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-[9px] font-black px-2.5 py-1 rounded-lg border shadow-sm ${
                    rule.severity === 'CRITICAL' ? 'bg-red-50 text-red-700 border-red-100' :
                    rule.severity === 'HIGH' ? 'bg-blue-600/5 text-blue-600 border-blue-600/20' :
                    'bg-slate-100 text-slate-500 border-slate-200'
                  }`}>
                    {rule.severity}
                  </span>
                  <div className={`w-2.5 h-2.5 rounded-full transition-all ${rule.enabled ? 'bg-emerald-500 shadow-lg shadow-emerald-200' : 'bg-slate-200'}`} />
                </div>
                <div>
                  <div className="text-sm font-black text-slate-900 group-hover:text-blue-600 transition-colors tracking-tight">{rule.name}</div>
                  <div className="text-[10px] font-mono font-black text-slate-400 mt-1 uppercase tracking-widest">{rule.id}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Rule Detail Panel */}
        <div className="flex-1 bg-white border border-border rounded-[2rem] flex flex-col overflow-hidden shadow-sm ring-1 ring-black/5">
          {selectedRule ? (
            <div className="flex flex-col h-full">
              <div className="p-8 border-b border-slate-50 bg-slate-50/20 flex items-center justify-between">
                <div className="flex items-center gap-5">
                  <div className={`p-4 rounded-3xl shadow-lg ring-1 ring-black/5 ${selectedRule.enabled ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400'}`}>
                    <FileCode size={28} />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-slate-900 tracking-tight leading-none">{selectedRule.name}</h3>
                    <p className="text-[10px] font-mono font-black text-slate-400 mt-2 uppercase tracking-widest">{selectedRule.id}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => toggleRuleEnabled(selectedRule.id)}
                    className={`px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] border transition-all flex items-center gap-3 shadow-sm ${
                      selectedRule.enabled 
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-100' 
                      : 'bg-slate-50 text-slate-500 border-slate-200'
                    }`}
                  >
                    {selectedRule.enabled ? <Check size={16} /> : <AlertCircle size={16} />}
                    {selectedRule.enabled ? 'Rule Active' : 'Rule Inactive'}
                  </button>
                  <button className="p-3 border border-slate-200 rounded-2xl text-slate-400 hover:text-red-600 hover:bg-red-50 hover:border-red-100 transition-all shadow-sm group">
                    <Trash2 size={20} className="group-hover:scale-110 transition-transform" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-auto p-10 space-y-10">
                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.3em]">Operational Description</label>
                  <p className="text-sm font-bold text-slate-700 bg-slate-50 p-8 rounded-[1.5rem] border border-slate-200 leading-relaxed shadow-inner border-l-[6px] border-l-blue-600">
                    {selectedRule.description}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between px-1">
                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.3em] flex items-center gap-3">
                      <Code2 size={16} className="text-blue-600" /> Periscope WASM Heuristics
                    </label>
                    <span className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] bg-blue-600/5 px-3 py-1.5 rounded-xl border border-blue-600/10">Version 1.2.4-Native</span>
                  </div>
                  <div className="bg-slate-900 p-10 rounded-[2.5rem] border border-slate-800 font-mono text-sm overflow-auto max-h-[500px] shadow-2xl relative">
                    <div className="absolute top-6 right-8 text-[9px] font-black text-slate-500 uppercase tracking-widest">WAT Format</div>
                    <pre className="text-emerald-400 leading-relaxed font-bold">{selectedRule.wasm_code}</pre>
                  </div>
                </div>
              </div>

              <div className="p-8 border-t border-slate-50 bg-slate-50/50 flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <button className="text-[10px] font-black text-slate-400 hover:text-blue-600 uppercase tracking-[0.2em] flex items-center gap-2.5 group transition-colors">
                    <Play size={18} className="group-hover:translate-x-1 transition-transform" /> Unit Test Logic
                  </button>
                  <div className="w-px h-6 bg-slate-200" />
                  <button className="text-[10px] font-black text-slate-400 hover:text-blue-600 uppercase tracking-[0.2em] flex items-center gap-2.5 transition-colors">
                    <Save size={18} /> Stash Draft
                  </button>
                </div>
                <button 
                  onClick={handlePublish}
                  disabled={isPublishing}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-blue-600/30 transition-all flex items-center gap-3 active:scale-95 disabled:opacity-50"
                >
                  {isPublishing ? <Loader2 size={18} className="animate-spin" /> : <Rocket size={18} />}
                  {isPublishing ? 'Pushing Logic...' : 'Synchronize To Fleet'}
                </button>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-300 p-20 text-center bg-slate-50/20">
               <div className="p-10 bg-slate-100 rounded-full mb-10 border border-slate-200 shadow-inner opacity-40">
                 <ShieldCheck size={80} className="text-blue-600" />
               </div>
               <h3 className="text-lg font-black uppercase tracking-[0.3em] text-slate-900 mb-4">Awaiting Logic Selection</h3>
               <p className="text-xs text-slate-500 font-bold max-w-sm leading-relaxed uppercase tracking-wider">Select a security policy from the repository to analyze its WASM instruction set.</p>
            </div>
          )}
        </div>
      </div>

      {/* Create New Rule Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-xl animate-in fade-in" onClick={() => setIsCreateModalOpen(false)} />
          <div className="relative w-full max-w-3xl bg-white border border-slate-200 rounded-[3rem] shadow-[0_30px_100px_rgba(0,0,0,0.15)] animate-in zoom-in-95 duration-300 overflow-hidden flex flex-col max-h-[95vh] ring-1 ring-black/5">
            <div className="p-10 border-b border-slate-100 flex items-center justify-between bg-blue-600">
              <div className="flex items-center gap-6">
                <div className="p-4 bg-white/20 text-white rounded-[1.5rem] shadow-lg ring-1 ring-white/20">
                  <Plus size={28} />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-white leading-none">Heuristic Architect</h3>
                  <p className="text-[10px] font-black text-white/80 uppercase tracking-[0.2em] mt-2">Designing native detection sequence</p>
                </div>
              </div>
              <button 
                onClick={() => setIsCreateModalOpen(false)} 
                className="p-3 hover:bg-white/10 rounded-full text-white/90 transition-colors"
              >
                <X size={32} />
              </button>
            </div>

            <form onSubmit={handleCreateRule} className="flex-1 overflow-auto p-12 space-y-10 bg-white">
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase text-blue-600 tracking-[0.2em]">Unique Logic ID</label>
                  <input 
                    type="text" 
                    required
                    value={newRule.id}
                    onChange={(e) => setNewRule(prev => ({ ...prev, id: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 px-6 py-4 rounded-[1.25rem] text-sm font-mono font-black outline-none focus:ring-2 ring-blue-600/10 shadow-inner"
                  />
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase text-blue-600 tracking-[0.2em]">Heuristic Weight</label>
                  <div className="relative">
                    <select 
                      className="w-full bg-slate-50 border border-slate-200 px-6 py-4 rounded-[1.25rem] text-sm font-black outline-none focus:ring-2 ring-blue-600/10 appearance-none cursor-pointer shadow-inner text-slate-800"
                      value={newRule.severity}
                      onChange={(e) => setNewRule(prev => ({ ...prev, severity: e.target.value }))}
                    >
                      <option value="CRITICAL">CRITICAL</option>
                      <option value="HIGH">HIGH</option>
                      <option value="MEDIUM">MEDIUM</option>
                      <option value="LOW">LOW</option>
                    </select>
                    <ChevronRight className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 rotate-90 pointer-events-none" size={20} />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase text-blue-600 tracking-[0.2em]">Rule Nomenclature</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Cross-Process Memory Siphon Detection"
                  value={newRule.name}
                  onChange={(e) => setNewRule(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 px-6 py-4.5 rounded-[1.25rem] text-sm font-black outline-none focus:ring-2 ring-blue-600/10 transition-all shadow-inner text-slate-900"
                />
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase text-blue-600 tracking-[0.2em]">Behavioral Context</label>
                <textarea 
                  required
                  placeholder="Summarize the detection logic intent and forensic triggers..."
                  value={newRule.description}
                  onChange={(e) => setNewRule(prev => ({ ...prev, description: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 px-6 py-4.5 rounded-[1.25rem] text-sm font-bold outline-none focus:ring-2 ring-blue-600/10 h-32 resize-none transition-all shadow-inner text-slate-700"
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between px-1">
                  <label className="text-[10px] font-black uppercase text-blue-600 tracking-[0.2em] flex items-center gap-3">
                    <Terminal size={18} /> WASM Logic Sequence
                  </label>
                  <span className="text-[9px] text-blue-600 font-black uppercase tracking-[0.2em] bg-blue-600/5 px-3 py-1.5 rounded-xl border border-blue-600/10">WAT Text Interface</span>
                </div>
                <textarea 
                  required
                  value={newRule.wasm_code}
                  onChange={(e) => setNewRule(prev => ({ ...prev, wasm_code: e.target.value }))}
                  className="w-full bg-slate-900 border border-slate-800 p-8 rounded-[2rem] text-sm font-mono text-emerald-400 outline-none focus:ring-2 ring-blue-600/30 h-64 resize-none transition-all shadow-2xl font-bold"
                />
              </div>

              <div className="flex items-center gap-4 p-6 bg-blue-600/5 rounded-[1.5rem] border border-blue-600/10 shadow-sm">
                <input 
                  type="checkbox" 
                  id="enabled-toggle"
                  checked={newRule.enabled}
                  onChange={(e) => setNewRule(prev => ({ ...prev, enabled: e.target.checked }))}
                  className="w-6 h-6 rounded-lg border-slate-200 bg-slate-50 text-blue-600 focus:ring-blue-600 shadow-sm cursor-pointer" 
                />
                <label htmlFor="enabled-toggle" className="text-xs font-black uppercase tracking-widest text-slate-600 cursor-pointer">
                  Activate logic sequence immediately on save
                </label>
              </div>
            </form>

            <div className="p-10 bg-slate-50 border-t border-slate-100 flex gap-5">
              <button 
                type="button"
                onClick={() => setIsCreateModalOpen(false)}
                className="flex-1 py-5 border border-slate-200 bg-white rounded-[1.5rem] text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-slate-900 hover:shadow-md transition-all font-black"
              >
                Discard
              </button>
              <button 
                type="submit"
                onClick={handleCreateRule}
                className="flex-1 py-5 bg-blue-600 hover:bg-blue-700 text-white rounded-[1.5rem] text-[10px] font-black uppercase tracking-[0.2em] shadow-2xl shadow-blue-600/30 transition-all flex items-center justify-center gap-4 active:scale-95"
              >
                <Save size={20} /> Initialize Logic
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};