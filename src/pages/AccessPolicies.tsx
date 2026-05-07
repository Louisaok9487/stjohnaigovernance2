import React, { useState } from 'react';
import { Card } from '@/src/components/ui/Card';
import { Shield, Check, X, Building2 } from 'lucide-react';
import { mockAITools } from '@/src/data/mockData';

export function AccessPolicies() {
  const departments = ['Engineering', 'Marketing', 'Sales', 'HR', 'Legal', 'Finance'];
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTools = mockAITools.filter(tool => 
    tool.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Role-Based Access Control (RBAC)</h2>
          <p className="text-slate-500 mt-1">Manage AI model access policies across organizational departments.</p>
        </div>
      </div>

      <Card>
        <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row gap-4 justify-between items-center bg-slate-50/50 rounded-t-xl">
          <div className="flex items-center gap-2">
            <Shield className="text-indigo-500" size={20} />
            <h3 className="font-semibold text-slate-900">Access Matrix</h3>
          </div>
          <input 
            type="text" 
            placeholder="Search AI models..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-64 px-3 py-1.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-center">
            <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-100 whitespace-nowrap">
              <tr>
                <th className="px-6 py-4 text-left font-semibold text-[11px] uppercase w-1/4">AI Model</th>
                {departments.map(dept => (
                  <th key={dept} className="px-4 py-4 font-semibold text-[11px] uppercase">
                    <div className="flex flex-col items-center gap-1">
                      <Building2 size={14} className="text-slate-400" />
                      {dept}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredTools.map((tool) => (
                <tr key={tool.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 text-left font-medium text-slate-900 border-r border-slate-100">
                    {tool.name}
                    <div className="text-xs text-slate-400 font-normal mt-0.5">{tool.status}</div>
                  </td>
                  {departments.map((dept, idx) => {
                    // Logic to simulate access based on standard rules
                    let hasAccess = false;
                    
                    if (tool.status === 'Banned') {
                      hasAccess = false;
                    } else if (tool.status === 'Under Review') {
                      // Maybe only specific departments have early access
                      hasAccess = (dept === 'Engineering' || dept === 'Legal') && idx % 2 === 0;
                    } else {
                      // Approved
                      if (tool.name.includes('Copilot') || tool.name.includes('Code')) {
                        hasAccess = dept === 'Engineering';
                      } else if (tool.name.includes('Enterprise')) {
                        hasAccess = true;
                      } else {
                        // Randomish simulation but consistent
                        hasAccess = (tool.name.length + dept.length) % 3 !== 0;
                      }
                    }

                    return (
                      <td key={dept} className="px-4 py-4">
                        {hasAccess ? (
                          <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 mx-auto">
                            <Check size={14} />
                          </div>
                        ) : (
                          <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-slate-100 text-slate-400 mx-auto">
                            <X size={14} />
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
