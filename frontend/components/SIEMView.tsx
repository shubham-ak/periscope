import React, { useState, useMemo } from 'react';
import { TelemetryEvent } from '../types';
import { 
  Search, 
  Download, 
  RefreshCw, 
  Cpu, 
  Globe, 
  FileText, 
  Database,
  X,
  Terminal,
  Clock,
  ExternalLink,
  Table as TableIcon,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const MOCK_TELEMETRY: TelemetryEvent[] = [
  { id: 'EV-10293', timestamp: '2024-05-20T15:00:12Z', type: 'process', hostname: 'WS-MARKETING-01', user: 'm_jones', summary: 'Process Started: chrome.exe --type=renderer', raw_data: { pid: 8291 } },
  { id: 'EV-10294', timestamp: '2024-05-20T15:00:15Z', type: 'network', hostname: 'DC-PRIMARY', user: 'SYSTEM', summary: 'Connection Established: 10.0.1.5 -> 10.0.8.22:445', raw_data: { protocol: 'TCP' } },
  { id: 'EV-10295', timestamp: '2024-05-20T15:01:02Z', type: 'file', hostname: 'WS-DEV-09', user: 'k_dev', summary: 'File Modified: C:\\Users\\k_dev\\Documents\\secrets.txt', raw_data: { action: 'write' } },
  { id: 'EV-10296', timestamp: '2024-05-20T15:01:05Z', type: 'registry', hostname: 'WS-CORP-01', user: 'SYSTEM', summary: 'Key Created: HKLM\\Run\\Updater', raw_data: { key: 'Updater' } },
  { id: 'EV-10297', timestamp: '2024-05-20T15:02:44Z', type: 'network', hostname: 'LAPTOP-OFFSITE', user: 'j_doe', summary: 'DNS Query: mal-server.top', raw_data: { query_type: 'A' } },
  { id: 'EV-10298', timestamp: '2024-05-20T15:03:00Z', type: 'process', hostname: 'WS-MARKETING-01', user: 'm_jones', summary: 'Process Terminated: notepad.exe', raw_data: { pid: 1102 } },
  { id: 'EV-10299', timestamp: '2024-05-20T15:04:10Z', type: 'file', hostname: 'WS-HR-02', user: 'l_white', summary: 'File Created: resume.pdf', raw_data: { action: 'create' } },
];

const ITEMS_PER_PAGE = 5;

export const SIEMView: React.FC = () => {
  const [selectedEvent, setSelectedEvent] = useState<TelemetryEvent | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredEvents = useMemo(() => {
    return MOCK_TELEMETRY.filter(e => {
      const matchesSearch = e.hostname.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          e.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          e.user.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = activeFilter === 'all' || e.type === activeFilter;
      return matchesSearch && matchesType;
    });
  }, [searchQuery, activeFilter]);

  const totalPages = Math.ceil(filteredEvents.length / ITEMS_PER_PAGE);
  const paginatedEvents = filteredEvents.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'process': return <Cpu size={14} className="text-blue-600" />;
      case 'network': return <Globe size={14} className="text-emerald-600" />;
      case 'file': return <FileText size={14} className="text-rose-600" />;
      case 'registry': return <Database size={14} className="text-amber-600" />;
      default: return <Terminal size={14} />;
    }
  };

  return (
    <div className="h-full flex flex-col gap-5">
      <div className="grid grid-cols-4 gap-5 shrink-0">
        <MetricCard label="Events / Sec" value="1,244" trend="+4%" />
        <MetricCard label="Signal Sources" value="482" />
        <MetricCard label="Active Data" value="1.2 TB" />
        <MetricCard label="Signal Latency" value="120ms" color="text-emerald-600" />
      </div>

      <div className="flex-1 flex gap-6 overflow-hidden">
        <div className="flex-1 flex flex-col min-w-0 space-y-5">
          <div className="flex items-center justify-between gap-5 bg-white p-5 rounded-2xl border border-border shadow-sm">
            <div className="relative flex-1 max-w-lg">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Query Signals..." 
                className="w-full bg-slate-50 border border-slate-200 pl-10 pr-4 py-2.5 rounded-xl text-xs outline-none focus:ring-2 ring-blue-600/10 font-black"
                value={searchQuery}
                onChange={(e) => {setSearchQuery(e.target.value); setCurrentPage(1);}}
              />
            </div>
            <div className="flex items-center gap-3">
               <button className="flex items-center gap-3 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-xl shadow-blue-100">
                 <Download size={16} /> Export
               </button>
            </div>
          </div>

          <div className="flex-1 bg-white border border-border rounded-2xl overflow-hidden shadow-sm flex flex-col">
            <div className="overflow-auto flex-1">
              <table className="w-full text-left table-fixed border-collapse">
                <thead className="bg-slate-50 text-[10px] uppercase font-black tracking-widest text-slate-500 border-b border-border sticky top-0 z-10 backdrop-blur-md">
                  <tr>
                    <th className="px-6 py-4 w-[180px]">Timestamp</th>
                    <th className="px-6 py-4 w-[120px]">Class</th>
                    <th className="px-6 py-4 w-[180px]">Host Identity</th>
                    <th className="px-6 py-4">Signal Summary</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {paginatedEvents.map((event) => (
                    <tr key={event.id} onClick={() => setSelectedEvent(event)} className={`group hover:bg-slate-50 cursor-pointer transition-all border-l-[4px] ${selectedEvent?.id === event.id ? 'bg-blue-600/[0.03] border-l-blue-600' : 'border-l-transparent'}`}>
                      <td className="px-6 py-4 text-[11px] font-mono text-slate-400 font-bold">{new Date(event.timestamp).toLocaleTimeString()}</td>
                      <td className="px-6 py-4"><span className="flex items-center gap-2 px-2 py-1 rounded-lg border text-[9px] font-black uppercase tracking-tighter shadow-sm bg-white">{getEventIcon(event.type)} {event.type}</span></td>
                      <td className="px-6 py-4 font-black text-slate-900 text-xs">{event.hostname}</td>
                      <td className="px-6 py-4 text-xs text-slate-700 font-bold truncate">{event.summary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-4 bg-slate-50 border-t border-border flex items-center justify-between">
              <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                Showing {paginatedEvents.length > 0 ? (currentPage-1)*ITEMS_PER_PAGE+1 : 0} to {Math.min(currentPage*ITEMS_PER_PAGE, filteredEvents.length)} of {filteredEvents.length} Signals
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="p-2 border border-slate-200 rounded-lg disabled:opacity-30 hover:bg-white"><ChevronLeft size={16} /></button>
                <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="p-2 border border-slate-200 rounded-lg disabled:opacity-30 hover:bg-white"><ChevronRight size={16} /></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const MetricCard = ({ label, value, trend, color }: any) => (
  <div className="bg-white border border-border p-5 rounded-2xl flex items-center justify-between shadow-sm">
    <div>
       <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1.5">{label}</div>
       <div className={`text-2xl font-black ${color || 'text-slate-900'}`}>{value}</div>
    </div>
    {trend && <div className="text-[10px] font-black text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-1 rounded-lg">{trend}</div>}
  </div>
);