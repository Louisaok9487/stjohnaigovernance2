import React from 'react';
import { Card } from '@/src/components/ui/Card';
import { ShieldCheck, Crosshair, AlertCircle } from 'lucide-react';
import { mockCompliance } from '@/src/data/mockData';
import { Badge } from '@/src/components/ui/Badge';

export function Compliance() {
  const getComplianceIcon = (status: string) => {
    if (status.includes('Non-Compliant') || status.includes('High Risk')) return <AlertCircle size={16} className="text-red-500" />;
    if (status.includes('Compliant')) return <ShieldCheck size={16} className="text-emerald-500" />;
    if (status === 'N/A') return <div className="w-1.5 h-1.5 rounded-full bg-slate-400"></div>;
    return <Crosshair size={16} className="text-amber-500" />;
  };

  const getComplianceColor = (status: string) => {
    if (status.includes('Non-Compliant') || status.includes('High Risk')) return 'bg-red-50 text-red-700 border-red-100';
    if (status.includes('Compliant')) return 'bg-emerald-50 text-emerald-700 border-emerald-100';
    if (status === 'N/A') return 'bg-slate-50 text-slate-600 border-slate-200';
    return 'bg-amber-50 text-amber-700 border-amber-100';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Regulatory Mapping</h2>
          <p className="text-slate-500 mt-1">Global compliance alignment for registered AI models.</p>
        </div>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 font-semibold text-[11px] uppercase w-1/4">AI System</th>
                <th className="px-6 py-4 font-semibold text-[11px] uppercase w-1/4">EU AI Act</th>
                <th className="px-6 py-4 font-semibold text-[11px] uppercase w-1/4">GDPR / Privacy Act</th>
                <th className="px-6 py-4 font-semibold text-[11px] uppercase w-1/4">HIPAA</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {mockCompliance.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-slate-900">{item.tool}</td>
                  <td className="px-6 py-4">
                     <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${getComplianceColor(item.euAiAct)}`}>
                        {getComplianceIcon(item.euAiAct)}
                        {item.euAiAct}
                     </span>
                  </td>
                  <td className="px-6 py-4">
                     <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${getComplianceColor(item.privacyAct)}`}>
                        {getComplianceIcon(item.privacyAct)}
                        {item.privacyAct}
                     </span>
                  </td>
                  <td className="px-6 py-4">
                     <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${getComplianceColor(item.hipaa)}`}>
                        {getComplianceIcon(item.hipaa)}
                        {item.hipaa}
                     </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      
      <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-5 mt-6">
        <h4 className="font-semibold text-indigo-900 mb-2 text-sm">Regulatory Insights</h4>
        <p className="text-sm text-indigo-800">
          The EU AI Act categorizes general-purpose AI systems (GPAI). Models categorized as "Compliant" here have established sufficient systemic risk mitigation and data governance documentation according to preliminary assessments. 
        </p>
      </div>
    </div>
  );
}
