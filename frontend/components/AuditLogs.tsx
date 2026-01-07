import React, { useState, useMemo } from 'react';
import { Search, Download, Clock, ChevronLeft, ChevronRight } from 'lucide-react';

const MOCK_AUDIT = [
  { id: '1', user: 'j_doe@periscope.ai', action: 'Update Security Policy (Global)', timestamp: '2024-05-20 14:22:10', ip: '122.1.8.9' },
  { id: '2', user: 'system_svc', action: 'Agent Deployment Triggered', timestamp: '2024-05-20 12:01:05', ip: '10.0.0.1' },
  { id: '3', user: 'admin_rob', action: 'Alert Resolved (AL-1095)', timestamp: '2024-05-20 09:44:32', ip: '45.12.99.1' },
  { id: '4', user: 'm_smith@periscope.ai', action: 'Login Success', timestamp: '2024-05-20 08:30:11', ip: '122.1.8.9' },
  { id: '5', user: 'admin_rob', action: 'Quarantine Host (WS-MARKETING-01)', timestamp: '2024-05-19 23:15:00', ip: '45.12.99.1' },
  { id: '6', user: 'system_svc', action: 'Agent Heartbeat Restored (SRV-WEB)', timestamp: '2024-05-19 22:10:00', ip: '10.0.0.1' },
  { id: '7', user: 'admin_rob', action: 'Created Detection Rule (WASM-04)', timestamp: '2024-05-19 21:05:32', ip: '45.12.99.1' },
];

const ITEMS_PER_PAGE = 5;

export const AuditLogs: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredLogs = useMemo(() => {
    return MOCK_AUDIT.filter(log => 
      log.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.ip.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const totalPages = Math.ceil(filteredLogs.length / ITEMS_PER_PAGE);
  const paginatedLogs = filteredLogs.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  return (
    <div className="space-y-6">
       <div className="flex items-center justify-between bg-white p-8 rounded-2xl border border-border shadow-sm">
        <div>
          <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">Immutable Audit Log</h2>
          <p className="text-xs font-bold text-slate-400 mt-2 uppercase tracking-widest">Governed history of platform mutations.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all shadow-xl shadow-blue-100 flex items-center gap-3">
          <Download size={18} /> Export Forensic CSV
        </button>
      </div>

      <div className="bg-white border border-border rounded-2xl overflow-hidden shadow-sm flex flex-col">
        <div className="p-5 border-b border-slate-50 bg-slate-50/50 flex items-center gap-5">
          <div className="relative flex-1">
             <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
             <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => {setSearchQuery(e.target.value); setCurrentPage(1);}}
              placeholder="Query Audit Trails..." 
              className="w-full bg-white border border-slate-200 pl-11 pr-5 py-3 rounded-2xl text-xs font-black outline-none focus:ring-2 ring-blue-600/10 shadow-sm"
            />
          </div>
        </div>
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 text-[10px] uppercase font-black tracking-widest text-slate-500 border-b border-slate-100">
            <tr>
              <th className="px-6 py-5">Timestamp</th>
              <th className="px-6 py-5">Identity Context</th>
              <th className="px-6 py-5">Platform Mutation</th>
              <th className="px-6 py-5">Origin IP</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {paginatedLogs.map((log) => (
              <tr key={log.id} className="hover:bg-slate-50/50 transition-colors group">
                <td className="px-6 py-5 font-mono text-[11px] font-black text-slate-400">{log.timestamp}</td>
                <td className="px-6 py-5 text-xs font-black text-slate-900">{log.user}</td>
                <td className="px-6 py-5 text-xs font-bold text-slate-700 group-hover:text-blue-600 transition-colors">{log.action}</td>
                <td className="px-6 py-5 text-[10px] font-mono font-black text-slate-400">{log.ip}</td>
              </tr>
            ))}
          </tbody>
        </table>
        
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
          <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
            Showing {paginatedLogs.length > 0 ? (currentPage-1)*ITEMS_PER_PAGE+1 : 0} to {Math.min(currentPage*ITEMS_PER_PAGE, filteredLogs.length)} of {filteredLogs.length} Entries
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="p-2 border border-slate-200 rounded-lg disabled:opacity-30 hover:bg-white"><ChevronLeft size={16} /></button>
            <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="p-2 border border-slate-200 rounded-lg disabled:opacity-30 hover:bg-white"><ChevronRight size={16} /></button>
          </div>
        </div>
      </div>
    </div>
  );
};