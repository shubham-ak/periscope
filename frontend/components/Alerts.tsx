import React, { useState, useEffect, useMemo } from 'react';
import { Alert } from '../types';
import { SEVERITY_COLORS } from '../constants';
import { gemini } from '../services/gemini';
import { 
  Loader2, 
  Sparkles, 
  X, 
  ShieldAlert, 
  Search, 
  CheckCircle2, 
  RefreshCw,
  Inbox,
  Check,
  Globe,
  Monitor,
  Terminal,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const MOCK_ALERTS: Alert[] = [
  { id: 'AL-1092', severity: 'CRITICAL', status: 'OPEN', title: 'Ransomware Activity Detected', source_ip: '192.168.1.105', agent_id: 'WS-MARKETING-01', created_at: '2024-05-20T14:20:00Z', rule_id: 'RULE-MAL-001', description: 'Repeated unauthorized file encryption pattern detected in User folders.', tags: ['T1486', 'Ransomware'] },
  { id: 'AL-1093', severity: 'HIGH', status: 'ACKNOWLEDGED', title: 'Credential Dumping via LSASS', source_ip: '10.0.0.5', agent_id: 'DC-PRIMARY', created_at: '2024-05-20T14:05:00Z', rule_id: 'RULE-EXP-042', description: 'LSASS memory access from an untrusted process variant detected.', tags: ['T1003', 'Credentials'] },
  { id: 'AL-1094', severity: 'MEDIUM', status: 'OPEN', title: 'Suspicious Powershell Execution', source_ip: '172.16.4.12', agent_id: 'WS-DEV-09', created_at: '2024-05-20T13:15:00Z', rule_id: 'RULE-BEH-882', description: 'Encoded command execution detected using IEX download string.', tags: ['T1059.001'] },
  { id: 'AL-1095', severity: 'LOW', status: 'RESOLVED', title: 'Unusual Login Location', source_ip: '45.12.33.2', agent_id: 'SAAS-PORTAL-01', created_at: '2024-05-20T11:30:00Z', rule_id: 'RULE-IDM-101', description: 'User logged in from unexpected geographic region.', tags: ['Identity'] },
  { id: 'AL-1096', severity: 'HIGH', status: 'OPEN', title: 'Suspicious DLL Side-Loading', source_ip: '10.0.4.12', agent_id: 'WS-HR-04', created_at: '2024-05-20T10:45:00Z', rule_id: 'RULE-BEH-202', description: 'Untrusted DLL loaded by a signed system process.', tags: ['Persistence'] },
  { id: 'AL-1097', severity: 'CRITICAL', status: 'OPEN', title: 'Data Exfiltration via DNS', source_ip: '192.168.1.200', agent_id: 'SRV-SQL-01', created_at: '2024-05-20T09:20:00Z', rule_id: 'RULE-NET-505', description: 'High entropy DNS queries detected pointing to suspicious TLD.', tags: ['Exfiltration'] },
  { id: 'AL-1098', severity: 'MEDIUM', status: 'RESOLVED', title: 'Insecure Port Scanning', source_ip: '10.0.5.55', agent_id: 'WS-DEV-12', created_at: '2024-05-19T23:55:00Z', rule_id: 'RULE-NET-101', description: 'Internal asset performing sequential port scans.', tags: ['Reconnaissance'] },
];

const ITEMS_PER_PAGE = 5;

export const Alerts: React.FC = () => {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [severityFilter, setSeverityFilter] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [currentPage, setCurrentPage] = useState(1);

  const fetchAlerts = async () => {
    setLoading(true);
    setTimeout(() => {
      setAlerts(MOCK_ALERTS);
      setLoading(false);
    }, 600);
  };

  useEffect(() => {
    fetchAlerts();
  }, []);

  const filteredAlerts = useMemo(() => {
    const result = alerts.filter(alert => {
      const matchesSearch = alert.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          alert.agent_id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          alert.source_ip.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          alert.id.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSeverity = severityFilter === 'ALL' || alert.severity === severityFilter;
      const matchesStatus = statusFilter === 'ALL' || alert.status === statusFilter;
      return matchesSearch && matchesSeverity && matchesStatus;
    });
    setCurrentPage(1); // Reset to page 1 on filter change
    return result;
  }, [alerts, searchQuery, severityFilter, statusFilter]);

  const totalPages = Math.ceil(filteredAlerts.length / ITEMS_PER_PAGE);
  const paginatedAlerts = filteredAlerts.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const handleAnalyze = async (alert: Alert) => {
    setIsAnalyzing(true);
    const result = await gemini.analyzeAlert(alert);
    setAnalysis(result || "Failed to analyze.");
    setIsAnalyzing(false);
  };

  const handleTriage = (alertId: string, action: string) => {
    setAlerts(prev => prev.map(a => a.id === alertId ? { ...a, status: action } : a));
    if (selectedAlert?.id === alertId) {
      setSelectedAlert(prev => prev ? { ...prev, status: action } : null);
    }
  };

  if (loading) {
    return (
      <div className="h-full flex flex-col items-center justify-center space-y-4">
        <Loader2 className="animate-spin text-blue-600" size={40} />
        <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em]">Synchronizing Intelligence Cluster...</p>
      </div>
    );
  }

  return (
    <div className="flex h-full gap-6">
      <div className="flex-1 flex flex-col min-w-0 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-border shadow-sm">
          <div className="flex items-center gap-3 flex-1 min-w-[300px]">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Query Alerts (IP, Host, ID)..." 
                className="w-full bg-slate-50 border border-slate-200 pl-10 pr-4 py-2.5 rounded-xl text-xs outline-none focus:ring-2 ring-blue-600/10 transition-all font-black"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button onClick={fetchAlerts} className="p-2.5 border border-slate-200 rounded-xl text-slate-500 hover:text-blue-600 hover:bg-slate-50 transition-all">
              <RefreshCw size={18} />
            </button>
          </div>
          
          <div className="flex items-center gap-2">
            <select 
              className="bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-xl text-[10px] font-black outline-none cursor-pointer uppercase tracking-widest text-slate-600"
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
            >
              <option value="ALL">Severity: ANY</option>
              <option value="CRITICAL">Severity: CRITICAL</option>
              <option value="HIGH">Severity: HIGH</option>
              <option value="MEDIUM">Severity: MEDIUM</option>
              <option value="LOW">Severity: LOW</option>
            </select>

            <select 
              className="bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-xl text-[10px] font-black outline-none cursor-pointer uppercase tracking-widest text-slate-600"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="ALL">Status: ANY</option>
              <option value="OPEN">Status: OPEN</option>
              <option value="ACKNOWLEDGED">Status: TRIAGED</option>
              <option value="RESOLVED">Status: RESOLVED</option>
            </select>
          </div>
        </div>

        <div className="border border-border rounded-2xl overflow-hidden bg-white flex-1 flex flex-col shadow-sm">
          <div className="overflow-auto flex-1">
            <table className="w-full text-left border-collapse table-fixed">
              <thead className="bg-slate-50 text-[10px] uppercase font-black text-slate-500 border-b border-border sticky top-0 z-10 backdrop-blur-md">
                <tr>
                  <th className="px-6 py-4 w-[110px]">ID</th>
                  <th className="px-6 py-4 w-[120px]">Severity</th>
                  <th className="px-6 py-4">Title</th>
                  <th className="px-6 py-4 w-[140px]">Rule ID</th>
                  <th className="px-6 py-4 w-[140px]">Source IP</th>
                  <th className="px-6 py-4 w-[160px]">Asset ID</th>
                  <th className="px-6 py-4 w-[120px]">Lifecycle</th>
                  <th className="px-6 py-4 w-[140px]">Detected</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {paginatedAlerts.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-6 py-32 text-center">
                      <div className="flex flex-col items-center opacity-20">
                        <Inbox size={64} className="mb-4 text-blue-600" />
                        <p className="text-xl font-black uppercase tracking-[0.2em] text-slate-900">Zero Threats Detected</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  paginatedAlerts.map((alert) => (
                    <tr 
                      key={alert.id} 
                      className={`group hover:bg-slate-50 transition-all cursor-pointer border-l-[4px] ${selectedAlert?.id === alert.id ? 'border-blue-600 bg-blue-600/[0.03]' : 'border-transparent'}`}
                      onClick={() => { setSelectedAlert(alert); setAnalysis(null); }}
                    >
                      <td className="px-6 py-4 text-[10px] font-mono font-black text-slate-400 truncate">{alert.id}</td>
                      <td className="px-6 py-4">
                        <span className={`text-[9px] font-black px-2.5 py-1 rounded border shadow-sm ${
                          alert.severity === 'CRITICAL' ? 'bg-red-600 text-white border-red-700' :
                          alert.severity === 'HIGH' ? 'bg-blue-600 text-white border-blue-700' :
                          'bg-blue-100 text-blue-700 border-blue-200'
                        }`}>
                          {alert.severity}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm font-black text-slate-900 truncate tracking-tight">{alert.title}</div>
                      </td>
                      <td className="px-6 py-4 text-[10px] font-mono font-black text-blue-600 truncate flex items-center gap-2">
                        <Terminal size={12} className="shrink-0 opacity-50" />
                        {alert.rule_id}
                      </td>
                      <td className="px-6 py-4 text-[10px] font-mono text-slate-600 truncate flex items-center gap-2">
                        <Globe size={12} className="shrink-0 text-slate-400" />
                        {alert.source_ip}
                      </td>
                      <td className="px-6 py-4 text-[11px] font-black text-slate-700 truncate flex items-center gap-2">
                        <Monitor size={12} className="shrink-0 text-slate-400" />
                        {alert.agent_id}
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge status={alert.status} />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-[11px] text-slate-900 font-black">{new Date(alert.created_at).toLocaleTimeString()}</div>
                        <div className="text-[9px] text-slate-400 font-bold uppercase">{new Date(alert.created_at).toLocaleDateString()}</div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          {/* Pagination Footer */}
          <div className="p-4 bg-slate-50 border-t border-border flex items-center justify-between">
            <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
              Showing {(currentPage-1)*ITEMS_PER_PAGE + 1} to {Math.min(currentPage*ITEMS_PER_PAGE, filteredAlerts.length)} of {filteredAlerts.length} Alerts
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
                    className={`w-8 h-8 rounded-lg text-[10px] font-black transition-all ${currentPage === page ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-slate-500 hover:bg-white border border-transparent hover:border-slate-200'}`}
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

      {selectedAlert && (
        <div className="w-[480px] border border-border rounded-2xl bg-white flex flex-col shadow-2xl shrink-0 overflow-hidden ring-1 ring-black/5 animate-in slide-in-from-right-8">
          <div className="p-5 border-b border-border bg-blue-600 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ShieldAlert size={20} className="text-white animate-pulse" />
              <h3 className="font-black text-[11px] uppercase tracking-[0.2em] text-white">Security Forensics</h3>
            </div>
            <button onClick={() => { setSelectedAlert(null); setAnalysis(null); }} className="p-2 hover:bg-white/10 rounded-full text-white/70 hover:text-white transition-colors">
              <X size={24} />
            </button>
          </div>
          <div className="flex-1 overflow-auto p-8 space-y-8 bg-slate-50/30">
            <section>
              <div className="flex items-center justify-between mb-4">
                 <span className={`text-[10px] font-black px-3 py-1.5 rounded border shadow-md ${
                    selectedAlert.severity === 'CRITICAL' ? 'bg-red-600 text-white border-red-700' :
                    'bg-blue-600 text-white border-blue-700'
                 }`}>
                    {selectedAlert.severity}
                  </span>
                  <StatusBadge status={selectedAlert.status} />
              </div>
              <h2 className="text-2xl font-black text-slate-900 leading-tight tracking-tight">{selectedAlert.title}</h2>
            </section>
            <section className="space-y-5 pt-5 border-t border-slate-200">
              <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] flex items-center gap-2">
                <Sparkles size={14} className="text-blue-600" /> Sentinel AI
              </h4>
              {!analysis ? (
                <button 
                  onClick={() => handleAnalyze(selectedAlert)}
                  disabled={isAnalyzing}
                  className="w-full py-5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-4 shadow-xl shadow-blue-600/20 disabled:opacity-50 transition-all active:scale-[0.98]"
                >
                  {isAnalyzing ? <Loader2 size={20} className="animate-spin" /> : <Sparkles size={20} />}
                  {isAnalyzing ? 'Extracting Intelligence...' : 'Generate AI Remediation'}
                </button>
              ) : (
                <div className="bg-white border border-blue-600/10 rounded-2xl p-6 text-sm text-slate-700 leading-relaxed shadow-lg">
                  {analysis}
                </div>
              )}
            </section>
          </div>
          <div className="p-6 border-t border-border bg-white space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <TriageBtn label="Acknowledge" icon={<Check size={16}/>} onClick={() => handleTriage(selectedAlert.id, 'ACKNOWLEDGED')} active={selectedAlert.status === 'ACKNOWLEDGED'} />
              <TriageBtn label="Resolve" icon={<CheckCircle2 size={16}/>} onClick={() => handleTriage(selectedAlert.id, 'RESOLVED')} active={selectedAlert.status === 'RESOLVED'} />
            </div>
            <button className="w-full py-4 bg-red-600 hover:bg-red-700 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all shadow-xl shadow-red-100 active:translate-y-px">
              Contain & Isolate Asset
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const StatusBadge = ({ status }: { status: string }) => {
  const styles: any = {
    OPEN: 'bg-red-100 text-red-700 border-red-200',
    ACKNOWLEDGED: 'bg-blue-100 text-blue-700 border-blue-200',
    RESOLVED: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  };
  return <span className={`text-[9px] font-black uppercase tracking-[0.2em] px-3 py-1.5 rounded-lg border shadow-sm ${styles[status] || styles.OPEN}`}>{status}</span>;
};

const DetailTile = ({ label, value, icon }: any) => (
  <div className="bg-white p-4 rounded-2xl border border-slate-100 group hover:border-blue-600/30 transition-all shadow-sm">
    <div className="text-[9px] font-black text-slate-400 uppercase mb-2 tracking-widest flex items-center gap-2">
       {icon} {label}
    </div>
    <div className="text-[11px] font-black text-slate-900 truncate">{value}</div>
  </div>
);

const TriageBtn = ({ label, icon, onClick, active }: any) => (
  <button 
    onClick={onClick}
    className={`flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border ${
      active ? 'bg-blue-600 border-transparent text-white shadow-xl shadow-blue-600/20 hover:bg-blue-700' : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-100'
    }`}
  >
    {icon} {label}
  </button>
);