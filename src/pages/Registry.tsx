import React, { useState, useMemo } from 'react';
import { Card, CardContent } from '@/src/components/ui/Card';
import { Badge } from '@/src/components/ui/Badge';
import { Search, Filter, ChevronRight, Cloud, Server, Plug, ArrowUpDown, ShieldCheck, Clock, AlertTriangle } from 'lucide-react';
import { mockAITools } from '@/src/data/mockData';
import { AITool } from '@/src/types';

interface RegistryProps {
  onSelectTool: (tool: AITool) => void;
}

export function Registry({ onSelectTool }: RegistryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [riskFilter, setRiskFilter] = useState('All');
  const [ownerFilter, setOwnerFilter] = useState('All');
  const [sortConfig, setSortConfig] = useState<{ key: keyof AITool | ''; direction: 'asc' | 'desc' }>({ key: '', direction: 'asc' });
  
  const filteredTools = useMemo(() => {
    let filtered = mockAITools.filter(tool => {
      const matchesSearch = tool.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            tool.vendor.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'All' || tool.status === statusFilter;
      const matchesRisk = riskFilter === 'All' || tool.risk === riskFilter;
      const matchesOwner = ownerFilter === 'All' || tool.owner === ownerFilter;
      return matchesSearch && matchesStatus && matchesRisk && matchesOwner;
    });

    if (sortConfig.key) {
      filtered.sort((a, b) => {
        const aValue = a[sortConfig.key as keyof AITool];
        const bValue = b[sortConfig.key as keyof AITool];
        if (aValue === undefined || bValue === undefined) return 0;
        
        if (aValue < bValue) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }
    return filtered;
  }, [searchTerm, statusFilter, riskFilter, ownerFilter, sortConfig]);

  const requestSort = (key: keyof AITool) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Approved': return <Badge variant="success">Approved</Badge>;
      case 'Under Review': return <Badge variant="warning">Under Review</Badge>;
      case 'Banned': return <Badge variant="destructive">Banned</Badge>;
      default: return <Badge>{status}</Badge>;
    }
  };

  const getRiskBadge = (risk: string) => {
    switch (risk) {
      case 'Low': return <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> Low</span>;
      case 'Medium': return <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-amber-500"></span> Medium</span>;
      case 'High': return <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-red-500"></span> High</span>;
      default: return null;
    }
  };

  const getDeploymentIcon = (type?: string) => {
    switch (type) {
      case 'SaaS': return <Cloud size={14} className="text-slate-400" aria-label="SaaS" />;
      case 'API': return <Plug size={14} className="text-slate-400" aria-label="API Integration" />;
      case 'Self-Hosted': return <Server size={14} className="text-slate-400" aria-label="Self-Hosted" />;
      default: return null;
    }
  };

  const owners = Array.from(new Set(mockAITools.map(t => t.owner)));

  const totalApproved = mockAITools.filter(t => t.status === 'Approved').length;
  const pendingReviews = mockAITools.filter(t => t.status === 'Under Review').length;
  const highRiskModels = mockAITools.filter(t => t.risk === 'High').length;

  return (
    <div className="space-y-6">
      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
              <ShieldCheck size={20} />
            </div>
            <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Approved Models</p>
          </div>
          <p className="text-3xl font-bold text-slate-900">{totalApproved}</p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-amber-50 rounded-lg text-amber-600">
              <Clock size={20} />
            </div>
            <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Pending Reviews</p>
          </div>
          <p className="text-3xl font-bold text-slate-900">{pendingReviews}</p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-red-50 rounded-lg text-red-600">
              <AlertTriangle size={20} />
            </div>
            <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">High-Risk Detected</p>
          </div>
          <p className="text-3xl font-bold text-slate-900">{highRiskModels}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col">
        <div className="p-4 border-b border-slate-100 flex flex-col xl:flex-row gap-4 justify-between xl:items-center">
          <h3 className="font-semibold text-slate-900">Official AI Registry</h3>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
              <input 
                type="text" 
                placeholder="Search registry..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="text-xs border border-slate-200 rounded px-8 py-1.5 w-48 focus:outline-none focus:border-indigo-500"
              />
            </div>
            <select 
              className="text-xs border border-slate-200 rounded px-2 py-1.5 focus:outline-none focus:border-indigo-500"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="Approved">Approved</option>
              <option value="Under Review">Under Review</option>
              <option value="Banned">Banned</option>
            </select>
            <select 
              className="text-xs border border-slate-200 rounded px-2 py-1.5 focus:outline-none focus:border-indigo-500"
              value={riskFilter}
              onChange={(e) => setRiskFilter(e.target.value)}
            >
              <option value="All">All Risks</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
            <select 
              className="text-xs border border-slate-200 rounded px-2 py-1.5 focus:outline-none focus:border-indigo-500"
              value={ownerFilter}
              onChange={(e) => setOwnerFilter(e.target.value)}
            >
              <option value="All">All Owners</option>
              {owners.map(owner => (
                <option key={owner} value={owner}>{owner}</option>
              ))}
            </select>
          </div>
        </div>
        
        <div className="flex-1 overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 font-medium whitespace-nowrap">
              <tr>
                <th 
                  className="px-6 py-3 font-semibold text-[11px] uppercase cursor-pointer hover:bg-slate-100 transition-colors"
                  onClick={() => requestSort('name')}
                >
                  <div className="flex items-center gap-1">Model/Tool <ArrowUpDown size={12} /></div>
                </th>
                <th className="px-6 py-3 font-semibold text-[11px] uppercase">Status</th>
                <th 
                  className="px-6 py-3 font-semibold text-[11px] uppercase cursor-pointer hover:bg-slate-100 transition-colors"
                  onClick={() => requestSort('risk')}
                >
                  <div className="flex items-center gap-1">Risk <ArrowUpDown size={12} /></div>
                </th>
                <th className="px-6 py-3 font-semibold text-[11px] uppercase">Owner</th>
                <th className="px-6 py-3 font-semibold text-[11px] uppercase">Last Audited</th>
                <th 
                  className="px-6 py-3 font-semibold text-[11px] uppercase cursor-pointer hover:bg-slate-100 transition-colors text-right"
                  onClick={() => requestSort('activeUsers')}
                >
                  <div className="flex items-center justify-end gap-1">Active Users <ArrowUpDown size={12} /></div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredTools.map((tool) => (
                <tr 
                  key={tool.id} 
                  className="hover:bg-slate-50 transition-colors cursor-pointer group"
                  onClick={() => onSelectTool(tool)}
                >
                  <td className="px-6 py-4">
                    <div className="font-medium text-slate-900 flex items-center gap-1.5">
                      {getDeploymentIcon(tool.deploymentType)} {tool.name}
                    </div>
                    <div className="text-xs text-slate-400">{tool.vendor}</div>
                  </td>
                  <td className="px-6 py-4">{getStatusBadge(tool.status)}</td>
                  <td className="px-6 py-4">{getRiskBadge(tool.risk)}</td>
                  <td className="px-6 py-4 text-xs text-slate-600">{tool.owner}</td>
                  <td className="px-6 py-4 text-xs text-slate-500">{tool.lastAudited || 'N/A'}</td>
                  <td className="px-6 py-4 text-xs font-medium text-slate-700 text-right">
                    {tool.activeUsers !== undefined ? tool.activeUsers.toLocaleString() : 'N/A'}
                  </td>
                </tr>
              ))}
              {filteredTools.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-slate-500 text-sm">
                    No tools found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
