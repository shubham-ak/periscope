
import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { Alerts } from './components/Alerts';
import { ThreatGraph } from './components/ThreatGraph';
import { SIEMView } from './components/SIEMView';
import { AgentManagement } from './components/AgentManagement';
import { PolicyEditor } from './components/PolicyEditor';
import { Timeline } from './components/Timeline';
import { SearchQuery } from './components/SearchQuery';
import { Settings } from './components/Settings';
import { AuditLogs } from './components/AuditLogs';
import { View } from './types';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>(View.DASHBOARD);

  const renderContent = () => {
    switch (activeView) {
      case View.DASHBOARD:
        return <Dashboard />;
      case View.ALERTS:
        return <Alerts />;
      case View.THREAT_GRAPH:
        return <ThreatGraph />;
      case View.SIEM:
        return <SIEMView />;
      case View.AGENTS:
        return <AgentManagement />;
      case View.POLICY_EDITOR:
        return <PolicyEditor />;
      case View.TIMELINE:
        return <Timeline />;
      case View.SEARCH:
        return <SearchQuery />;
      case View.SETTINGS:
        return <Settings />;
      case View.AUDIT_LOGS:
        return <AuditLogs />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout activeView={activeView} onViewChange={setActiveView}>
      <div className="h-full animate-in fade-in duration-500">
        {renderContent()}
      </div>
    </Layout>
  );
};

export default App;
