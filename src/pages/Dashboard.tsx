import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/Card';
import { Badge } from '@/src/components/ui/Badge';
import { ShieldAlert, Users, DatabaseZap, CheckCircle2, AlertTriangle, X } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { mockShadowTrafficData, mockAlerts, mockAITools } from '@/src/data/mockData';

export function Dashboard() {
  const COLORS = ['#10b981', '#f59e0b', '#ef4444'];
  const [dashboardAlerts, setDashboardAlerts] = useState(mockAlerts.slice(0, 5));
  const [selectedSlice, setSelectedSlice] = useState<{name: string, value: number} | null>(null);

  const sliceDetails: Record<string, { tools: string[], desc: string }> = {
    'Approved AI (ChatGPT Ent, Copilot)': {
      desc: 'Traffic to sanctioned AI endpoints with active enterprise agreements.',
      tools: ['ChatGPT Enterprise (48%)', 'GitHub Copilot (35%)', 'Salesforce Einstein (17%)']
    },
    'Shadow AI (ChatGPT Free, Claude Web)': {
      desc: 'Traffic to consumer-grade AI endpoints lacking enterprise data protection.',
      tools: ['ChatGPT Free (55%)', 'Claude 3 Web (30%)', 'Perplexity AI (15%)']
    },
    'Banned AI Services': {
      desc: 'Traffic to explicitly blocked services known for high security risks or IP violations.',
      tools: ['Midjourney.com (60%)', 'PDF.ai (25%)', 'Unverified API endpoints (15%)']
    }
  };

  const handleAlertAction = (id: string, action: string) => {
    if (action === 'Ignore' || action === 'Acknowledge') {
       setDashboardAlerts(prev => prev.filter(a => a.id !== id));
    } else {
       alert(`Rule Creation Workflow would open for incident: ${id}`);
    }
  };
  
  const stats = [
    { label: "Active AI Inventory", value: mockAITools.filter(t => t.status === 'Approved').length + 20, icon: CheckCircle2, color: "text-emerald-600", desc: "+2 since last month" },
    { label: "Critical Alerts", value: "03", icon: ShieldAlert, color: "text-red-600", desc: "Shadow AI traffic detected" },
    { label: "Total Models Tracked", value: mockAITools.length + 30, icon: DatabaseZap, color: "text-indigo-600", desc: "Across all departments" }
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.slice(0, 2).map((stat, i) => (
          <div key={i} className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
             <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">{stat.label}</p>
             <p className={`text-2xl font-bold mt-1 ${i === 1 ? 'text-red-600' : 'text-slate-900'}`}>{stat.value}</p>
             <p className={`text-xs mt-2 ${i === 1 ? 'text-red-400' : 'text-slate-400'}`}>{stat.desc}</p>
          </div>
        ))}

        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex items-center gap-6">
          <div className="flex-1">
            <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Discovery Engine: Shadow AI Gap</p>
            <div className="flex items-end gap-2 mt-2">
              <p className="text-2xl font-bold">32%</p>
              <p className="text-xs text-slate-500 pb-1">Unsanctioned Traffic</p>
            </div>
          </div>
          <div className="flex gap-1 items-end h-12 w-24 md:w-32">
            <div className="w-full bg-emerald-500 h-[68%]"></div>
            <div className="w-full bg-red-500 h-[32%]"></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Shadow AI Discovery */}
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>Shadow AI Discovery</CardTitle>
            <CardDescription>Network traffic analysis to known AI domains (vs Registry)</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={mockShadowTrafficData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                  onClick={(data) => {
                    if (data && data.name) setSelectedSlice({ name: data.name, value: data.value });
                  }}
                  className="cursor-pointer"
                >
                  {mockShadowTrafficData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} className="hover:opacity-80 transition-opacity" />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={60} wrapperStyle={{ paddingTop: '20px' }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Active Alerts Widget */}
        <div className="flex flex-col gap-6">
          <div className="bg-slate-900 text-white rounded-xl shadow-lg border border-slate-800 p-5 flex-1">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-bold tracking-wide">POLICY ENFORCEMENT</h3>
              <span className="animate-pulse flex h-2 w-2 rounded-full bg-red-500"></span>
            </div>
            <div className="space-y-4 h-[350px] overflow-y-auto pr-2">
              {dashboardAlerts.map((alert) => {
                const isBlocked = alert.status === 'Blocked';
                const borderColor = isBlocked ? 'border-red-500' : 'border-amber-500';
                const typeColor = isBlocked ? 'text-red-400' : 'text-amber-400';
                const alertType = isBlocked ? 'BLOCK_ACTION' : 'FLAG_SENSITIVE';
                
                return (
                  <div key={alert.id} className={`bg-slate-800/50 p-3 rounded-lg border-l-4 ${borderColor}`}>
                    <div className="flex justify-between items-start">
                      <span className={`text-[10px] ${typeColor} font-mono`}>{alertType}</span>
                      <span className="text-[10px] opacity-50">
                        {new Date(alert.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                      </span>
                    </div>
                    <p className="text-xs mt-1 text-slate-300">
                      User <span className="font-bold text-white">{alert.user.split('@')[0]}</span> {alert.action.replace(/^(Block: |Flag: |Alert: )/, '').charAt(0).toLowerCase() + alert.action.replace(/^(Block: |Flag: |Alert: )/, '').slice(1)}
                    </p>
                    <div className="flex gap-2 mt-3 pt-3 border-t border-slate-700/50">
                       <button onClick={() => handleAlertAction(alert.id, 'Acknowledge')} className="text-[10px] bg-slate-700/50 hover:bg-emerald-600/80 hover:text-white text-slate-300 px-2 py-1 flex-1 rounded uppercase font-bold tracking-wider transition-colors">Ack</button>
                       <button onClick={() => handleAlertAction(alert.id, 'Ignore')} className="text-[10px] bg-slate-700/50 hover:bg-slate-600/80 hover:text-white text-slate-300 px-2 py-1 flex-1 rounded uppercase font-bold tracking-wider transition-colors">Ignore</button>
                       <button onClick={() => handleAlertAction(alert.id, 'Create Rule')} className="text-[10px] bg-slate-700/50 hover:bg-indigo-600/80 hover:text-white text-slate-300 px-2 py-1 flex-1 rounded uppercase font-bold tracking-wider transition-colors">Create Rule</button>
                    </div>
                  </div>
                );
              })}
              {dashboardAlerts.length === 0 && (
                <div className="text-center py-6 text-slate-500 text-sm">All alerts have been remediated.</div>
              )}
            </div>
            <button className="w-full mt-6 py-2 bg-slate-700 hover:bg-slate-600 text-xs font-bold rounded uppercase tracking-widest transition-colors shrink-0">
              Simulate Violation
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
            <h3 className="text-xs font-bold text-slate-500 mb-3 uppercase tracking-wider">Governance Compliance</h3>
            <div className="flex items-center gap-4">
              <div className="relative h-16 w-16">
                <svg className="h-full w-full" viewBox="0 0 36 36">
                  <path className="stroke-slate-100" strokeWidth="4" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  <path className="stroke-indigo-500" strokeWidth="4" strokeDasharray="85, 100" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-xs font-bold">85%</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">Policy Coverage</p>
                <p className="text-xs text-slate-400">18/21 Active Use-Cases documented.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Pie Chart Modal */}
      {selectedSlice && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl p-6 max-w-md w-full border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-bold text-slate-900">{selectedSlice.name}</h3>
              <button 
                onClick={() => setSelectedSlice(null)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100 transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            <p className="text-sm text-slate-600 mb-6">
              {sliceDetails[selectedSlice.name]?.desc || "Network proxy endpoints detected via heuristic analysis."}
            </p>
            
            <div className="space-y-4">
              <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-500">Top Service Breakdown</h4>
              <ul className="space-y-2">
                {sliceDetails[selectedSlice.name]?.tools.map((tool, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm text-slate-700 bg-slate-50 p-2.5 rounded border border-slate-100">
                    <div className={`w-2 h-2 rounded-full ${selectedSlice.name.includes('Banned') ? 'bg-red-500' : selectedSlice.name.includes('Approved') ? 'bg-emerald-500' : 'bg-amber-500'}`}></div>
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
            
            <button 
              onClick={() => setSelectedSlice(null)}
              className="w-full mt-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold rounded-lg transition-colors cursor-pointer"
            >
              Close Details
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
