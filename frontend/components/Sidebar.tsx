import React from 'react';
import { MENU_ITEMS } from '../constants';
import { View } from '../types';
import { ShieldCheck } from 'lucide-react';

interface SidebarProps {
  activeView: View;
  onViewChange: (view: View) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeView, onViewChange }) => {
  return (
    <aside className="w-64 border-r border-border flex flex-col bg-white shrink-0 shadow-sm z-20">
      <div className="p-6 flex items-center gap-3">
        <div className="p-2 brand-icon-gradient rounded-lg shadow-lg shadow-blue-600/20">
          <ShieldCheck className="text-white" size={24} />
        </div>
        <div>
          <h2 className="font-black text-lg leading-none tracking-tight text-slate-900">PERISCOPE</h2>
          <span className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-black">XDR PLATFORM</span>
        </div>
      </div>
      
      <nav className="flex-1 px-3 space-y-1 mt-4">
        {MENU_ITEMS.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs transition-all duration-200 uppercase tracking-wider font-black ${
                isActive 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20 translate-x-1 hover:bg-blue-700' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <span className={`${isActive ? 'text-white' : 'text-slate-400'}`}>{item.icon}</span>
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border">
        <div className="bg-slate-50 border border-border p-4 rounded-xl">
          <p className="text-[10px] font-black text-blue-600 mb-1 uppercase tracking-widest">Global Defense</p>
          <p className="text-[10px] text-slate-500 font-medium">1,240 endpoints active & monitored.</p>
        </div>
      </div>
    </aside>
  );
};