
import React from 'react';
import { Cpu, Globe, FileText, User, ChevronRight, MessageSquareCode } from 'lucide-react';

const EVENTS = [
  { id: 1, type: 'user', icon: <User size={14} />, time: '10:45:01 AM', title: 'User logon successful', desc: 'User j_smith logged in from 10.0.1.22 via RDP', severity: 'low' },
  { id: 2, type: 'process', icon: <Cpu size={14} />, time: '10:46:12 AM', title: 'Process spawned', desc: 'cmd.exe spawned by explorer.exe (PID: 2840)', severity: 'low' },
  { id: 3, type: 'network', icon: <Globe size={14} />, time: '10:48:33 AM', title: 'Outbound network connection', desc: 'Connection established to 45.2.1.88:443', severity: 'medium' },
  { id: 4, type: 'file', icon: <FileText size={14} />, time: '10:50:00 AM', title: 'Malicious file dropped', desc: 'C:\Temp\payload.exe created on disk', severity: 'critical' },
  { id: 5, type: 'process', icon: <Cpu size={14} />, time: '10:51:15 AM', title: 'Suspicious process execution', desc: 'payload.exe executed with elevated privileges', severity: 'critical' },
];

export const Timeline: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto space-y-10 pb-20">
      <div className="flex items-center justify-between bg-white p-8 rounded-3xl border border-border shadow-sm">
        <div>
          <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Signal Sequence Explorer</h2>
          <p className="text-xs font-bold text-slate-400 mt-2 uppercase tracking-widest">Chronological signal forensics for Incident #INC-2849</p>
        </div>
        <button className="flex items-center gap-3 bg-slate-50 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-slate-200 hover:bg-white hover:shadow-md transition-all text-slate-600">
          <MessageSquareCode size={18} /> Sync to SIEM Data plane
        </button>
      </div>

      <div className="relative px-4">
        <div className="absolute left-10 top-0 bottom-0 w-[2px] bg-slate-100" />
        
        <div className="space-y-16 relative">
          {EVENTS.map((event) => (
            <div key={event.id} className="flex gap-10 group">
              <div className={`relative z-10 w-14 h-14 rounded-2xl flex items-center justify-center border transition-all shadow-xl group-hover:scale-110 ${
                event.severity === 'critical' ? 'bg-red-50 border-red-200 text-red-600 ring-4 ring-red-50' :
                event.severity === 'medium' ? 'bg-amber-50 border-amber-200 text-amber-600' :
                'bg-white border-slate-200 text-slate-400'
              }`}>
                {event.icon}
              </div>
              
              <div className="flex-1 bg-white border border-border rounded-3xl p-8 hover:shadow-xl hover:border-slate-300 transition-all shadow-sm relative overflow-hidden group">
                {event.severity === 'critical' && (
                   <div className="absolute top-0 left-0 w-1.5 h-full bg-red-600" />
                )}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <span className="text-lg font-black text-slate-900 leading-none">{event.title}</span>
                    <span className={`text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-lg border shadow-sm ${
                      event.severity === 'critical' ? 'bg-red-600 text-white border-red-700' : 
                      'bg-slate-50 text-slate-500 border-slate-200'
                    }`}>
                      {event.severity}
                    </span>
                  </div>
                  <span className="text-[10px] font-black font-mono text-slate-400 bg-slate-50 px-3 py-1 rounded-lg">{event.time}</span>
                </div>
                <p className="text-sm text-slate-600 font-bold mb-6 leading-relaxed bg-slate-50/50 p-4 rounded-xl border border-slate-50">{event.desc}</p>
                
                <div className="flex items-center gap-6">
                  <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-brand-rust hover:text-brand-red transition-colors group">
                    View Forensic Data <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors">
                    Sequence Correlation
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
