
import React from 'react';
import { Sidebar } from './Sidebar';
import { View } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeView: View;
  onViewChange: (view: View) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeView, onViewChange }) => {
  return (
    <div className="flex h-screen w-full bg-background text-foreground overflow-hidden">
      <Sidebar activeView={activeView} onViewChange={onViewChange} />
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-14 border-b border-border flex items-center justify-between px-6 bg-white/80 backdrop-blur-md sticky top-0 z-50">
          <h1 className="text-sm font-bold tracking-tight text-slate-800 uppercase">
            {activeView.replace('_', ' ')}
          </h1>
          <div className="flex items-center gap-4">
            <div className="text-[10px] px-3 py-1 rounded-full bg-slate-100 text-slate-600 border border-border font-black uppercase tracking-wider">
              Cluster: US-EAST-1-XDR
            </div>
            <div className="w-8 h-8 rounded-full bg-slate-200 border border-border flex items-center justify-center text-xs font-bold text-slate-700">
              JD
            </div>
          </div>
        </header>
        <div className="flex-1 overflow-auto p-6">
          {children}
        </div>
      </main>
    </div>
  );
};
