import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/Card';
import { Badge } from '@/src/components/ui/Badge';
import { ArrowLeft, CheckCircle2, AlertTriangle, Shield, Download, Database, Activity, Network, Check, X } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { AITool } from '@/src/types';

interface ModelCardProps {
  tool: AITool;
  onBack: () => void;
}

const mockHealthData = [
  { month: 'Jan', toxicity: 2.1, hallucination: 4.5, bias: 1.2 },
  { month: 'Feb', toxicity: 1.8, hallucination: 4.2, bias: 1.4 },
  { month: 'Mar', toxicity: 1.5, hallucination: 3.8, bias: 1.1 },
  { month: 'Apr', toxicity: 1.2, hallucination: 3.5, bias: 0.9 },
  { month: 'May', toxicity: 1.4, hallucination: 3.0, bias: 0.8 },
];

export function ModelCard({ tool, onBack }: ModelCardProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'health' | 'lineage'>('overview');

  return (
    <div className="space-y-6 max-w-4xl">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors"
      >
        <ArrowLeft size={16} />
        Back to Registry
      </button>

      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 flex items-center gap-3">
            {tool.name}
            {tool.status === 'Approved' && <CheckCircle2 className="text-emerald-500" size={24} />}
            {tool.status === 'Under Review' && <AlertTriangle className="text-amber-500" size={24} />}
            {tool.status === 'Banned' && <Shield className="text-red-500" size={24} />}
          </h2>
          <p className="text-slate-500 mt-1 flex items-center gap-2">
            Provided by <span className="font-medium text-slate-900">{tool.vendor}</span> • 
            Managed by {tool.owner}
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm">
          <Download size={16} />
          Export PDF
        </button>
      </div>

      <div className="flex space-x-1 bg-slate-100/50 p-1 rounded-lg w-fit">
        <button
          onClick={() => setActiveTab('overview')}
          className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'overview' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <Database size={16} /> Overview
        </button>
        <button
          onClick={() => setActiveTab('health')}
          className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'health' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <Activity size={16} /> Evaluation & Bias
        </button>
        <button
          onClick={() => setActiveTab('lineage')}
          className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'lineage' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <Network size={16} /> Data Lineage
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          
          {activeTab === 'overview' && (
            <>
              <Card>
                <CardHeader>
                  <CardTitle>Purpose & Functionality</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-700 leading-relaxed text-sm">
                    {tool.purpose}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Intended Use Cases</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {tool.useCases.map((uc, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-slate-700">
                        <CheckCircle2 size={18} className="text-indigo-500 shrink-0 mt-0.5" />
                        {uc}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Card className="border-red-100 bg-red-50/30">
                  <CardHeader>
                    <CardTitle className="text-red-800 flex items-center gap-2">
                      <AlertTriangle size={18} /> Limitations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-red-900/80 leading-relaxed">
                      {tool.limitations}
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-blue-100 bg-blue-50/30">
                  <CardHeader>
                    <CardTitle className="text-blue-800 flex items-center gap-2">
                      <Database size={18} /> Data Sources
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-blue-900/80 leading-relaxed">
                      {tool.dataSources}
                    </p>
                  </CardContent>
                </Card>
              </div>
            </>
          )}

          {activeTab === 'health' && (
            <Card>
              <CardHeader>
                <CardTitle>Model Health Monitoring</CardTitle>
                <p className="text-xs text-slate-500 mt-1">Continuous tracking of safety and bias metrics.</p>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={mockHealthData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                      <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                      <Legend wrapperStyle={{ paddingTop: '20px' }} />
                      <Line type="monotone" dataKey="toxicity" name="Toxicity Rate (%)" stroke="#ef4444" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                      <Line type="monotone" dataKey="hallucination" name="Hallucination Index" stroke="#f59e0b" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                      <Line type="monotone" dataKey="bias" name="Bias Score" stroke="#8b5cf6" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'lineage' && (
            <Card>
              <CardHeader>
                <CardTitle>Data Lineage & Integration Map</CardTitle>
                <p className="text-xs text-slate-500 mt-1">Authorized internal data sources accessible by this model.</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-lg">
                    <div className="flex justify-center items-center gap-3">
                       <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded flex items-center justify-center font-bold">ZS</div>
                       <div>
                         <h4 className="font-semibold text-slate-900 text-sm">Zendesk Support Tickets</h4>
                         <p className="text-xs text-slate-500">Read-Only API Access</p>
                       </div>
                    </div>
                    {tool.risk !== 'High' ? (
                       <Badge variant="success" className="flex items-center gap-1"><Check size={12}/> Connected</Badge>
                    ) : (
                       <Badge variant="destructive" className="flex items-center gap-1"><X size={12}/> Blocked</Badge>
                    )}
                  </div>
                  
                  <div className="flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-lg">
                    <div className="flex justify-center items-center gap-3">
                       <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded flex items-center justify-center font-bold">CF</div>
                       <div>
                         <h4 className="font-semibold text-slate-900 text-sm">Confluence Knowledge Base</h4>
                         <p className="text-xs text-slate-500">RAG Indexing Active</p>
                       </div>
                    </div>
                    {tool.risk !== 'High' ? (
                       <Badge variant="success" className="flex items-center gap-1"><Check size={12}/> Connected</Badge>
                    ) : (
                       <Badge variant="destructive" className="flex items-center gap-1"><X size={12}/> Blocked</Badge>
                    )}
                  </div>

                  <div className="flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-lg opacity-75">
                    <div className="flex justify-center items-center gap-3">
                       <div className="w-10 h-10 bg-amber-100 text-amber-600 rounded flex items-center justify-center font-bold">HR</div>
                       <div>
                         <h4 className="font-semibold text-slate-900 text-sm">Workday (HR Data)</h4>
                         <p className="text-xs text-slate-500">Strictly Prohibited</p>
                       </div>
                    </div>
                    <Badge variant="destructive" className="flex items-center gap-1"><X size={12}/> Blocked</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader className="bg-slate-50/50 rounded-t-xl border-b border-slate-100">
              <CardTitle className="text-sm uppercase tracking-wider text-slate-500">Governance Policy</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-slate-100">
                <div className="p-4 flex justify-between items-center">
                  <span className="text-sm text-slate-600">Approval Status</span>
                  <Badge variant={tool.status === 'Approved' ? 'success' : tool.status === 'Banned' ? 'destructive' : 'warning'}>
                    {tool.status}
                  </Badge>
                </div>
                <div className="p-4 flex justify-between items-center">
                  <span className="text-sm text-slate-600">Risk Score</span>
                  <Badge variant={tool.risk === 'Low' ? 'success' : tool.risk === 'Medium' ? 'warning' : 'destructive'}>
                    {tool.risk} Risk
                  </Badge>
                </div>
                <div className="p-4 flex flex-col gap-2">
                  <span className="text-sm text-slate-600">Allowed Data Tier</span>
                  <div className="bg-slate-100 rounded-lg p-3 text-sm font-medium text-center text-slate-800">
                    {tool.allowedData}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

