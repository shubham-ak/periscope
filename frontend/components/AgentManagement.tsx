import React, { useState, useMemo } from 'react';
import { Agent } from '../types';
import { STATUS_COLORS } from '../constants';
import { 
  MoreVertical, 
  Search, 
  Filter, 
  Zap, 
  Settings2, 
  ArrowUpCircle, 
  Loader2, 
  ChevronDown,
  Download,
  RefreshCw,
  Globe,
  Monitor,
  X,
  Check,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const MOCK_AGENTS: Agent[] = [
  { id: 'AGT-001', hostname: 'WS-CORP-01', ip_address: '10.0.4.5', os: 'Windows 11 Pro', status: 'ONLINE', last_seen: '2024-05-20T14:22:00Z', version: '2.4.1' },
  { id: 'AGT-002', hostname: 'SRV-DATABASE', ip_address: '10.0.1.22', os: 'Ubuntu 22.04 LTS', status: 'ONLINE', last_seen: '2024-05-20T14:25:00Z', version: '2.3.8' },
  { id: 'AGT-003', hostname: 'LAPTOP-OFFSITE', ip_address: '192.168.4.1', os: 'macOS Sonoma', status: 'OFFLINE', last_seen: '2024-05-20T10:15:00Z', version: '2.4.0' },
  { id: 'AGT-004', hostname: 'WS-DEV-99', ip_address: '10.0.8.12', os: 'Windows 10 Enterprise', status: 'UNINSTALLED', last_seen: '2024-05-18T09:00:00Z', version: '1.9.9' },
  { id: 'AGT-005', hostname: 'WS-FINANCE-02', ip_address: '10.0.4.18', os: 'Windows 11 Pro', status: 'ONLINE', last_seen: '2024-05-20T14:10:00Z', version: '2.3.5' },
  { id: 'AGT-006', hostname: 'WS-MARKETING-02', ip_address: '10.0.4.20', os: 'Windows 11 Pro', status: 'ONLINE', last_seen: '2024-05-20T14:05:00Z', version: '2.3.5' },
  { id: 'AGT-007', hostname: 'SRV-WEB-PROD', ip_address: '172.16.1.10', os: 'Debian 12', status: 'ONLINE', last_seen: '2024-05-20T13:50:00Z', version: '2.4.0' },
  { id: 'AGT-008', hostname: 'WS-EXEC-01', ip_address: '10.0.4.55', os: 'macOS Sonoma', status: 'OFFLINE', last_seen: '2024-05-19T22:15:00Z', version: '2.3.9' },
];

const MODULE_OPTIONS = [
  'Process Monitoring',
  'Network Traffic Analysis',
  'Registry Protection',
  'File Integrity Monitor',
  'Kernel Hooks Detection',
  'Memory Forensics'
];

const ITEMS_PER_PAGE = 5;

export const AgentManagement: React.FC = () => {
  const [selectedAgents, setSelectedAgents] = useState<Set<string>>(new Set());
  const [isConfigModalOpen, setIsConfigModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredAgents = useMemo(() => {
    return MOCK_AGENTS.filter(a => 
      a.hostname.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.ip_address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.id.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const totalPages = Math.ceil(filteredAgents.length / ITEMS_PER_PAGE);
  const paginatedAgents = filteredAgents.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const toggleSelectAll = () => {
    if (selectedAgents.size === paginatedAgents.length) {
      setSelectedAgents(new Set());
    } else {
      setSelectedAgents(new Set(paginatedAgents.map(a => a.id)));
    }
  };

  const toggleSelect = (id: string) => {
    const newSelection = new Set(selectedAgents);
    if (newSelection.has(id)) newSelection.delete(id);
    else newSelection.add(id);
    setSelectedAgents(newSelection);
  };

  return (
    <div className="space-y-6 relative h-full">
      <div className="flex items-center justify-between bg-white border border-border p-6 rounded-2xl shadow-sm">
        <div className="flex items-center gap-12">
          <StatMini label="Global Fleet" value="482" />
          <StatMini label="Healthy Nodes" value="471" color="text-emerald-600" />
          <StatMini label="Disconnected" value="8" color="text-slate-400" />
        </div>
        <div className="flex gap-4">
          <button className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 px-5 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all flex items-center gap-3">
            <Download size={18} /> Deploy Agent
          </button>
          <button 
            onClick={() => setIsConfigModalOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all flex items-center gap-3 shadow-xl shadow-blue-600/20"
          >
            <Zap size={18} fill="white" className="animate-pulse" /> Fleet Config
          </button>
        </div>
      </div>

      <div className="bg-white border border-border rounded-2xl overflow-hidden shadow-sm flex flex-col">
        <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between gap-5">
          <div className="relative flex-1 max-w-lg">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => {setSearchQuery(e.target.value); setCurrentPage(1);}}
              placeholder="Query Fleet: IP, Host, OS, Status..." 
              className="w-full bg-white border border-slate-200 pl-10 pr-4 py-3 rounded-2xl text-xs outline-none focus:ring-2 ring-blue-600/5 transition-all font-black"
            />
          </div>
          <div className="flex gap-3">
            <button className="p-3 border border-slate-200 rounded-xl text-slate-400 hover:text-blue-600 hover:bg-white hover:shadow-sm transition-all">
              <RefreshCw size={18} />
            </button>
          </div>
        </div>

        <div className="overflow-auto max-h-[calc(100vh-340px)]">
          <table className="w-full text-left border-collapse table-fixed">
            <thead className="bg-slate-50 text-[10px] uppercase font-black tracking-widest text-slate-500 sticky top-0 z-10 backdrop-blur-md border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 w-12 text-center">
                  <input 
                    type="checkbox" 
                    className="rounded border-slate-200 bg-slate-50 text-blue-600 focus:ring-blue-600 h-4 w-4 cursor-pointer" 
                    checked={selectedAgents.size > 0 && selectedAgents.size === paginatedAgents.length}
                    onChange={toggleSelectAll}
                  />
                </th>
                <th className="px-6 py-4 w-[120px]">Node ID</th>
                <th className="px-6 py-4">System Identity</th>
                <th className="px-6 py-4 w-[160px]">Network interface</th>
                <th className="px-6 py-4 w-[180px]">Platform OS</th>
                <th className="px-6 py-4 w-[140px]">Telemetry</th>
                <th className="px-6 py-4 w-[180px]">Last Heartbeat</th>
                <th className="px-6 py-4 w-[100px] text-right">Ops</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {paginatedAgents.map((agent) => {
                const isSelected = selectedAgents.has(agent.id);
                return (
                  <tr key={agent.id} className={`group transition-all hover:bg-slate-50/80 cursor-default ${isSelected ? 'bg-blue-600/[0.03] border-l-[4px] border-l-blue-600' : 'border-l-[4px] border-l-transparent'}`}>
                    <td className="px-6 py-4 text-center">
                      <input 
                        type="checkbox" 
                        className="rounded border-slate-200 bg-slate-50 text-blue-600 focus:ring-blue-600 h-4 w-4 cursor-pointer" 
                        checked={isSelected}
                        onChange={() => toggleSelect(agent.id)}
                      />
                    </td>
                    <td className="px-6 py-4 text-[10px] font-mono font-black text-slate-400 truncate">{agent.id}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <Monitor size={16} className="text-blue-600 shrink-0 opacity-50" />
                        <span className="text-xs font-black text-slate-900 truncate tracking-tight">{agent.hostname}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 font-mono text-[10px] font-black text-slate-600">
                        <Globe size={14} className="text-slate-300" />
                        {agent.ip_address}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-[11px] font-bold text-slate-500 truncate">{agent.os}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2.5">
                        <div className={`w-2.5 h-2.5 rounded-full shadow-sm ${STATUS_COLORS[agent.status as keyof typeof STATUS_COLORS]}`} />
                        <span className="text-[9px] font-black uppercase tracking-widest text-slate-700">{agent.status}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-[11px] text-slate-900 font-black">{new Date(agent.last_seen).toLocaleTimeString()}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="opacity-0 group-hover:opacity-100 transition-all flex justify-end gap-1">
                        <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-white rounded-xl shadow-sm border border-transparent hover:border-slate-100"><Settings2 size={16} /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        
        {/* Pagination Footer */}
        <div className="p-5 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-slate-500">
          <div className="flex items-center gap-6">
            <span>Showing {Math.min(filteredAgents.length, (currentPage-1)*ITEMS_PER_PAGE + 1)}-{Math.min(filteredAgents.length, currentPage*ITEMS_PER_PAGE)} of {filteredAgents.length} Nodes</span>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2 border border-slate-200 rounded-lg text-slate-500 hover:bg-white disabled:opacity-30 transition-all"
            >
              <ChevronLeft size={16} />
            </button>
            <div className="flex gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-8 h-8 rounded-lg transition-all ${currentPage === page ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-500 hover:bg-white border border-transparent hover:border-slate-200'}`}
                >
                  {page}
                </button>
              ))}
            </div>
            <button 
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-2 border border-slate-200 rounded-lg text-slate-500 hover:bg-white disabled:opacity-30 transition-all"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatMini = ({ label, value, color }: { label: string, value: string, color?: string }) => (
  <div className="flex flex-col">
    <div className="text-[10px] uppercase font-black text-slate-400 tracking-[0.2em] mb-1.5">{label}</div>
    <div className={`text-4xl font-black tracking-tighter ${color || 'text-slate-900'}`}>{value}</div>
  </div>
);