
export enum View {
  DASHBOARD = 'DASHBOARD',
  ALERTS = 'ALERTS',
  THREAT_GRAPH = 'THREAT_GRAPH',
  SIEM = 'SIEM',
  AGENTS = 'AGENTS',
  POLICY_EDITOR = 'POLICY_EDITOR',
  TIMELINE = 'TIMELINE',
  SEARCH = 'SEARCH',
  SETTINGS = 'SETTINGS',
  AUDIT_LOGS = 'AUDIT_LOGS'
}

export interface Rule {
  id: string;
  name: string;
  description: string;
  severity: string;
  enabled: boolean;
  wasm_code: string;
}

export interface Alert {
  id: string;
  severity: string;
  status: string;
  title: string;
  source_ip: string;
  agent_id: string;
  created_at: string;
  rule_id: string;
  // Optional UI-only extensions for enhanced visualization
  description?: string;
  tags?: string[];
}

export interface Agent {
  id: string;
  hostname: string;
  ip_address: string;
  os: string;
  status: string;
  last_seen: string;
  // UI extended properties
  version?: string;
}

export interface GraphNode {
  id: string;
  label: string;
}

export interface GraphLink {
  source: string;
  target: string;
  type: string;
}

export interface AuditLog {
  id: string;
  user: string;
  action: string;
  timestamp: string;
  ip: string;
}

export interface TelemetryEvent {
  id: string;
  timestamp: string;
  type: 'process' | 'file' | 'registry' | 'network';
  hostname: string;
  user: string;
  summary: string;
  raw_data: any;
}
