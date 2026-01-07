
import React from 'react';
import { User, Bell, Shield, Database, Cloud, Key } from 'lucide-react';

export const Settings: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto space-y-10 pb-20">
      <div className="bg-white p-8 rounded-3xl border border-border shadow-sm">
        <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">System Configuration</h2>
        <p className="text-xs font-bold text-slate-400 mt-2 uppercase tracking-widest">Global Governance for Periscope XDR Cloud</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <SettingCard 
          icon={<Shield className="text-brand-rust" />} 
          title="Security Policies" 
          desc="Global endpoint protection rules, quarantine triggers, and WASM logic sets." 
        />
        <SettingCard 
          icon={<Bell className="text-orange-500" />} 
          title="Telemetry Alerts" 
          desc="Incident notification routes, webhook triggers, and SIEM forwarding rules." 
        />
        <SettingCard 
          icon={<Cloud className="text-blue-500" />} 
          title="Signal Connectors" 
          desc="Manage signal ingestion keys for AWS, Azure, GCP and SaaS log planes." 
        />
        <SettingCard 
          icon={<Database className="text-emerald-500" />} 
          title="Retention Matrix" 
          desc="Define forensic retention windows and telemetry storage tiering." 
        />
        <SettingCard 
          icon={<Key className="text-amber-500" />} 
          title="Identity (SSO)" 
          desc="Azure AD, Okta, and SAML orchestration for platform access governance." 
        />
        <SettingCard 
          icon={<User className="text-slate-500" />} 
          title="Fleet Permissions" 
          desc="Role-based access control (RBAC) and security team provisioning." 
        />
      </div>

      <div className="bg-red-50 border border-red-100 p-10 rounded-[2.5rem] space-y-6 shadow-sm ring-1 ring-red-200/20">
        <div className="flex items-center gap-4">
           <div className="p-3 bg-red-600 text-white rounded-2xl shadow-lg">
             <Shield className="rotate-180" />
           </div>
           <h3 className="text-lg font-black text-red-700 uppercase tracking-widest">Danger Zone</h3>
        </div>
        <p className="text-xs font-bold text-red-900/60 uppercase tracking-widest leading-relaxed">System-wide resets or data purges will permanently terminate all active monitoring threads and forensic signals.</p>
        <div className="flex gap-4 pt-2">
          <button className="px-8 py-3.5 bg-red-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-red-700 transition-all shadow-xl shadow-red-200">
            Emergency Reset Agents
          </button>
          <button className="px-8 py-3.5 border border-red-200 bg-white text-red-600 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-red-50 transition-all">
            Purge Forensic Data
          </button>
        </div>
      </div>
    </div>
  );
};

const SettingCard = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
  <div className="bg-white border border-border p-8 rounded-[2rem] hover:shadow-2xl hover:border-slate-300 transition-all cursor-pointer group shadow-sm ring-1 ring-black/5">
    <div className="flex items-center gap-5 mb-5">
      <div className="p-3.5 bg-slate-50 rounded-2xl group-hover:scale-110 transition-transform border border-slate-100 shadow-inner">
        {icon}
      </div>
      <h3 className="font-black text-slate-900 uppercase tracking-tight">{title}</h3>
    </div>
    <p className="text-xs text-slate-500 font-bold leading-relaxed uppercase tracking-widest opacity-80">{desc}</p>
  </div>
);
