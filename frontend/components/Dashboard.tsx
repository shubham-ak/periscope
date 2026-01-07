
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Monitor, TrendingUp, ShieldAlert, CheckCircle2 } from 'lucide-react';

const MOCK_DATA = [
  { name: 'Mon', alerts: 12, threats: 4 },
  { name: 'Tue', alerts: 19, threats: 2 },
  { name: 'Wed', alerts: 45, threats: 8 },
  { name: 'Thu', alerts: 32, threats: 15 },
  { name: 'Fri', alerts: 25, threats: 6 },
  { name: 'Sat', alerts: 10, threats: 2 },
  { name: 'Sun', alerts: 8, threats: 1 },
];

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Summary Widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Alerts Summary Widget */}
        <div className="bg-white border border-border p-6 rounded-2xl hover:shadow-xl hover:shadow-blue-600/5 transition-all shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-blue-50 rounded-lg text-blue-600 border border-blue-100">
                <ShieldAlert size={20} />
              </div>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Alerts Summary</span>
            </div>
            <span className="text-[10px] font-black bg-blue-500/10 text-blue-600 px-2 py-0.5 rounded border border-blue-500/20">LIVE</span>
          </div>
          <div className="flex items-end justify-between mb-4">
            <div>
              <div className="text-4xl font-black text-slate-900">84</div>
              <div className="text-[10px] text-slate-500 font-black uppercase tracking-tighter">Active security events</div>
            </div>
            <div className="flex flex-col gap-1 items-end">
              <span className="px-2 py-0.5 bg-red-600 text-white text-[9px] font-black rounded shadow-sm">12 CRITICAL</span>
              <span className="px-2 py-0.5 bg-blue-600 text-white text-[9px] font-black rounded shadow-sm">22 HIGH</span>
            </div>
          </div>
          <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden flex border border-slate-200">
            <div className="bg-red-600 h-full" style={{ width: '15%' }} />
            <div className="bg-blue-600 h-full" style={{ width: '45%' }} />
            <div className="bg-orange-500 h-full" style={{ width: '20%' }} />
            <div className="bg-slate-300 h-full" style={{ width: '20%' }} />
          </div>
        </div>

        {/* Agents Status Widget */}
        <div className="bg-white border border-border p-6 rounded-2xl hover:shadow-xl hover:shadow-slate-200/50 transition-all shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-slate-50 rounded-lg text-slate-500 border border-slate-100">
                <Monitor size={20} />
              </div>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Agents Status</span>
            </div>
            <div className="flex items-center gap-1 text-[10px] text-emerald-600 font-black">
              <CheckCircle2 size={10} /> 98.2% HEALTH
            </div>
          </div>
          <div className="flex items-end justify-between">
            <div>
              <div className="text-4xl font-black text-slate-900">482</div>
              <div className="text-[10px] text-slate-500 font-black uppercase tracking-tighter">Connected endpoints</div>
            </div>
            <div className="space-y-1 text-right">
              <div className="text-xs font-black text-emerald-600">471 Online</div>
              <div className="text-xs font-black text-red-600">8 Offline</div>
              <div className="text-xs font-black text-amber-600">3 Vuln</div>
            </div>
          </div>
        </div>

        {/* Threat Trends Widget */}
        <div className="bg-white border border-border p-6 rounded-2xl hover:shadow-xl hover:shadow-blue-600/5 transition-all shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-blue-600 rounded-lg text-white shadow-lg shadow-blue-600/20">
                <TrendingUp size={20} />
              </div>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Threat Trends</span>
            </div>
            <div className="flex items-center gap-1 text-[10px] text-white font-black bg-blue-600 px-2.5 py-1 rounded shadow-md uppercase tracking-widest">
               Critical Risk
            </div>
          </div>
          <div className="flex items-end justify-between">
            <div>
              <div className="flex items-center gap-2">
                <div className="text-4xl font-black text-slate-900">+12.4%</div>
                <TrendingUp size={24} className="text-blue-600" />
              </div>
              <div className="text-[10px] text-slate-500 font-black uppercase tracking-tighter">Detection vs last 24h</div>
            </div>
            <div className="h-14 w-28">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MOCK_DATA.slice(-4)}>
                  <Area type="monotone" dataKey="threats" stroke="#2563eb" fill="#2563eb" fillOpacity={0.4} strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white border border-border rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Alert Velocity Matrix</h3>
            <div className="flex gap-4 text-[9px] font-black text-slate-500">
              <span className="flex items-center gap-1"><div className="w-2.5 h-2.5 rounded-full bg-blue-600" /> Threat Level</span>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_DATA}>
                <defs>
                  <linearGradient id="colorAlerts" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#1d4ed8" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={10} fontWeight="900" tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={10} fontWeight="900" tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  itemStyle={{ color: '#0f172a', fontSize: '12px', fontWeight: '900' }}
                />
                <Area type="monotone" dataKey="alerts" stroke="#2563eb" fillOpacity={1} fill="url(#colorAlerts)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white border border-border rounded-2xl p-6 shadow-sm">
          <h3 className="text-[10px] font-black uppercase tracking-widest mb-6 text-slate-400">Defense Engines</h3>
          <div className="space-y-3">
            <EngineStatus name="Behavioral Engine" status="Active" count={840} />
            <EngineStatus name="Cloud Sandbox" status="Active" count={122} />
            <EngineStatus name="Registry Shield" status="Active" count={45} active={true} />
            <EngineStatus name="Network Traffic" status="Active" count={3412} />
            <EngineStatus name="Kernel Monitor" status="Idle" count={0} />
          </div>
        </div>
      </div>

      <div className="bg-white border border-border rounded-2xl p-6 shadow-sm">
        <h3 className="text-[10px] font-black uppercase tracking-widest mb-6 text-slate-400">High-Risk Assets</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={MOCK_DATA}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" stroke="#64748b" fontSize={10} fontWeight="900" tickLine={false} axisLine={false} />
              <YAxis stroke="#64748b" fontSize={10} fontWeight="900" tickLine={false} axisLine={false} />
              <Tooltip 
                 cursor={{fill: 'rgba(0,0,0,0.02)'}}
                 contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px' }}
              />
              <Bar dataKey="threats" fill="#2563eb" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

const EngineStatus = ({ name, status, count, active }: { name: string, status: string, count: number, active?: boolean }) => (
  <div className={`flex items-center justify-between p-4 rounded-xl border transition-all ${active ? 'bg-blue-600 border-transparent text-white shadow-lg' : 'border-slate-100 bg-slate-50 text-slate-900 hover:border-slate-200'}`}>
    <div>
      <div className="text-xs font-black uppercase tracking-tight">{name}</div>
      <div className={`text-[9px] font-black uppercase ${active ? 'text-white/80' : 'text-slate-400'}`}>{count.toLocaleString()} detections</div>
    </div>
    <div className={`text-[9px] font-black uppercase px-2.5 py-1 rounded shadow-sm ${status === 'Active' ? (active ? 'bg-white/20 text-white' : 'bg-emerald-100 text-emerald-700 border border-emerald-200') : 'bg-slate-200 text-slate-500'}`}>
      {status}
    </div>
  </div>
);
