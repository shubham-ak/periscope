import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { 
  Activity, Target, Layers, Share2, ExternalLink, X, ChevronRight, ShieldAlert, Zap
} from 'lucide-react';
import { GraphNode as GNode, GraphLink } from '../types';

const MOCK_NODES: GNode[] = [
  { id: 'n1', label: 'phishing_invoice.doc' },
  { id: 'n2', label: 'winword.exe' },
  { id: 'n3', label: 'powershell.exe' },
  { id: 'n4', label: 'update_task.xml' },
  { id: 'n5', label: 'lsass.exe' },
  { id: 'n6', label: '104.21.44.11' },
  { id: 'n7', label: 'stolen_creds.txt' },
  { id: 'n8', label: 'cmd.exe' },
];

const MOCK_EDGES: GraphLink[] = [
  { source: 'n1', target: 'n2', type: 'user_execution' },
  { source: 'n2', target: 'n3', type: 'process_spawn' },
  { source: 'n3', target: 'n4', type: 'persistence_creation' },
  { source: 'n3', target: 'n5', type: 'credential_dump' },
  { source: 'n3', target: 'n6', type: 'c2_beacon' },
  { source: 'n5', target: 'n7', type: 'file_creation' },
  { source: 'n4', target: 'n8', type: 'scheduled_execution' },
];

const MITRE_MAP: Record<string, { tactic: string, technique: string, id: string }> = {
  'user_execution': { tactic: 'Execution', technique: 'User Execution', id: 'T1204' },
  'process_spawn': { tactic: 'Execution', technique: 'Command and Scripting Interpreter', id: 'T1059' },
  'persistence_creation': { tactic: 'Persistence', technique: 'Scheduled Task/Job', id: 'T1053' },
  'credential_dump': { tactic: 'Credential Access', technique: 'OS Credential Dumping', id: 'T1003' },
  'c2_beacon': { tactic: 'Command and Control', technique: 'Application Layer Protocol', id: 'T1071' },
  'file_creation': { tactic: 'Exfiltration', technique: 'Data Staged', id: 'T1074' },
  'scheduled_execution': { tactic: 'Execution', technique: 'Scheduled Task', id: 'T1053.005' },
};

const KILL_CHAIN_STAGES = ['Initial Access', 'Execution', 'Persistence', 'Credential Access', 'C2', 'Exfiltration'];

export const ThreatGraph: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [selectedNode, setSelectedNode] = useState<GNode | null>(null);
  const [selectedEdge, setSelectedEdge] = useState<GraphLink | null>(null);

  const getEntityType = (label: string) => {
    const low = label.toLowerCase();
    if (low.includes('.exe')) return 'process';
    if (low.includes('.doc') || low.includes('.txt')) return 'file';
    if (low.match(/\d+\./)) return 'network';
    return 'generic';
  };

  useEffect(() => {
    if (!svgRef.current) return;
    const width = svgRef.current.clientWidth;
    const height = svgRef.current.clientHeight;
    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    svg.append('defs').append('marker')
      .attr('id', 'arrowhead').attr('viewBox', '-0 -5 10 10').attr('refX', 32).attr('refY', 0)
      .attr('orient', 'auto').attr('markerWidth', 5).attr('markerHeight', 5)
      .append('path').attr('d', 'M 0,-5 L 10,0 L 0,5').attr('fill', '#2563eb');

    const container = svg.append('g');
    const zoom = d3.zoom<SVGSVGElement, unknown>().scaleExtent([0.5, 2]).on('zoom', (event) => container.attr('transform', event.transform));
    svg.call(zoom);

    const simulation = d3.forceSimulation(MOCK_NODES as any)
      .force('link', d3.forceLink(MOCK_EDGES).id((d: any) => d.id).distance(180))
      .force('charge', d3.forceManyBody().strength(-600))
      .force('x', d3.forceX(width / 2).strength(0.1))
      .force('y', d3.forceY(height / 2).strength(0.1))
      .force('collision', d3.forceCollide().radius(80));

    const link = container.append('g').selectAll('g').data(MOCK_EDGES).join('g').attr('class', 'cursor-pointer').on('click', (e, d) => { setSelectedEdge(d); setSelectedNode(null); });
    link.append('line').attr('stroke', '#cbd5e1').attr('stroke-width', 2).attr('marker-end', 'url(#arrowhead)');
    link.append('text').attr('dy', -10).attr('text-anchor', 'middle').attr('fill', '#64748b').attr('font-size', '9px').attr('font-weight', '900').text((d: any) => MITRE_MAP[d.type]?.id || d.type.toUpperCase());

    const node = container.append('g').selectAll('g').data(MOCK_NODES).join('g').attr('class', 'cursor-pointer')
      .on('click', (e, d) => { setSelectedNode(d); setSelectedEdge(null); })
      .call(d3.drag<any, any>().on('start', (e, d) => { if (!e.active) simulation.alphaTarget(0.3).restart(); d.fx = d.x; d.fy = d.y; })
      .on('drag', (e, d) => { d.fx = e.x; d.fy = e.y; }).on('end', (e, d) => { if (!e.active) simulation.alphaTarget(0); d.fx = null; d.fy = null; }) as any);

    node.append('rect').attr('width', 140).attr('height', 44).attr('x', -70).attr('y', -22).attr('rx', 12).attr('fill', '#ffffff').attr('stroke', '#2563eb').attr('stroke-width', 2).attr('class', 'shadow-sm');
    node.append('text').attr('text-anchor', 'middle').attr('dy', 4).attr('fill', '#0f172a').attr('font-size', '10px').attr('font-weight', '900').text((d: any) => d.label);

    simulation.on('tick', () => {
      link.selectAll('line').attr('x1', (d: any) => d.source.x).attr('y1', (d: any) => d.source.y).attr('x2', (d: any) => d.target.x).attr('y2', (d: any) => d.target.y);
      link.selectAll('text').attr('x', (d: any) => (d.source.x + d.target.x) / 2).attr('y', (d: any) => (d.source.y + d.target.y) / 2);
      node.attr('transform', (d: any) => `translate(${d.x},${d.y})`);
    });

    return () => simulation.stop();
  }, []);

  return (
    <div className="h-full flex flex-col gap-4">
      <div className="flex items-center justify-between bg-white p-5 rounded-2xl border border-border shadow-sm">
        <div>
          <h2 className="text-xl font-black uppercase tracking-tight flex items-center gap-3 text-slate-900"><Activity className="text-blue-600" size={24} />Signal Path Sequencing</h2>
        </div>
        <div className="flex items-center gap-1.5">{KILL_CHAIN_STAGES.map((stage, idx) => (
          <div key={stage} className="flex items-center">
            <span className="text-[9px] font-black uppercase text-slate-500 tracking-widest bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">{stage}</span>
            {idx < KILL_CHAIN_STAGES.length - 1 && <ChevronRight size={12} className="text-slate-300 mx-1.5" />}
          </div>
        ))}</div>
      </div>
      <div className="flex-1 flex gap-6 overflow-hidden">
        <div className="flex-1 bg-white border border-border rounded-[2.5rem] relative overflow-hidden shadow-inner">
          <svg ref={svgRef} className="w-full h-full bg-slate-50/20" />
        </div>
        <div className="w-[400px] bg-white border border-border rounded-[2.5rem] flex flex-col shadow-2xl overflow-hidden shrink-0">
          {!selectedNode && !selectedEdge ? (
            <div className="flex-1 flex flex-col items-center justify-center p-12 text-center bg-slate-50/30">
               <Activity size={64} className="text-blue-600 animate-pulse mb-8" />
               <h3 className="text-xs font-black uppercase tracking-[0.3em] text-slate-900 mb-4">Incident Triage</h3>
            </div>
          ) : (
            <div className="flex-1 flex flex-col">
              <div className="p-6 border-b border-border bg-blue-600 flex items-center justify-between text-white">
                <span className="text-[10px] font-black uppercase tracking-[0.3em]">Path Telemetry</span>
                <button onClick={() => { setSelectedNode(null); setSelectedEdge(null); }}><X size={20} /></button>
              </div>
              <div className="p-8 space-y-10">
                <section><div className="text-[9px] font-black text-blue-600 uppercase mb-2">Identifier</div><div className="text-xl font-black text-slate-900">{selectedNode?.label || selectedEdge?.type}</div></section>
                <section className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4">
                  <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Tactic Layer</div>
                  <div className="text-sm font-black text-slate-900">{selectedEdge ? MITRE_MAP[selectedEdge.type]?.tactic : "Execution Target"}</div>
                </section>
                <button className="w-full py-5 bg-blue-600 hover:bg-blue-700 text-white rounded-[1.5rem] text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-blue-600/30">Full Attack Vector</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};