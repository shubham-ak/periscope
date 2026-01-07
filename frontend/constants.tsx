
import React from 'react';
import { 
  LayoutDashboard, 
  ShieldAlert, 
  Network, 
  Monitor, 
  FileCode, 
  History, 
  Search, 
  Settings, 
  ClipboardList,
  Database,
  Cpu,
  Globe,
  FileText,
  User
} from 'lucide-react';
import { View } from './types';

export const MENU_ITEMS = [
  { id: View.DASHBOARD, label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
  { id: View.ALERTS, label: 'Alerts', icon: <ShieldAlert size={20} /> },
  { id: View.THREAT_GRAPH, label: 'Threat Graph', icon: <Network size={20} /> },
  { id: View.SIEM, label: 'SIEM Explorer', icon: <Database size={20} /> },
  { id: View.AGENTS, label: 'Agents', icon: <Monitor size={20} /> },
  { id: View.POLICY_EDITOR, label: 'Rules & Policies', icon: <FileCode size={20} /> },
  { id: View.TIMELINE, label: 'Timeline', icon: <History size={20} /> },
  { id: View.SEARCH, label: 'Search & Query', icon: <Search size={20} /> },
  { id: View.AUDIT_LOGS, label: 'Audit Logs', icon: <ClipboardList size={20} /> },
  { id: View.SETTINGS, label: 'Settings', icon: <Settings size={20} /> },
];

export const SEVERITY_COLORS = {
  CRITICAL: 'bg-red-500/10 text-red-500 border-red-500/20',
  HIGH: 'bg-orange-500/10 text-orange-500 border-orange-500/20',
  MEDIUM: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
  LOW: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
};

export const STATUS_COLORS = {
  ONLINE: 'bg-green-500',
  OFFLINE: 'bg-zinc-500',
  UNINSTALLED: 'bg-red-500',
};

export const NODE_ICONS = {
  process: <Cpu size={16} />,
  network: <Globe size={16} />,
  file: <FileText size={16} />,
  user: <User size={16} />
};
