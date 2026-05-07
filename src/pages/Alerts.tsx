import React, { useState } from 'react';
import { Card, CardContent } from '@/src/components/ui/Card';
import { ShieldAlert, AlertTriangle, CheckCircle2, MoreVertical, X } from 'lucide-react';
import { mockAlerts } from '@/src/data/mockData';
import { Badge } from '@/src/components/ui/Badge';

export function Alerts() {
  const [alerts, setAlerts] = useState(mockAlerts);
  const [selectedAlertIds, setSelectedAlertIds] = useState<Set<string>>(new Set());

  const handleAction = (id: string, actionName: string) => {
    if (actionName === 'Ignore' || actionName === 'Acknowledge') {
      setAlerts(alerts.filter(a => a.id !== id));
      const newSet = new Set(selectedAlertIds);
      newSet.delete(id);
      setSelectedAlertIds(newSet);
    } else {
      alert(`Policy builder modal triggered for incident: ${id}`);
    }
  };

  const getStatusBadge = (status: string) => {
    return <Badge variant={status === 'Blocked' ? 'destructive' : 'warning'}>{status}</Badge>;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Incident Alerts</h2>
          <p className="text-slate-500 mt-1">Review, remediate, and generate policy rules from network violations.</p>
        </div>
      </div>

      <Card>
        <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50 rounded-t-xl">
          <h3 className="font-semibold text-slate-900">All Detected Incidents ({alerts.length})</h3>
          <div className="flex items-center gap-2">
            <button className="text-xs px-3 py-1.5 bg-white border border-slate-200 rounded hover:bg-slate-50 font-medium">Export CSV</button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 font-semibold text-[11px] uppercase">Timestamp</th>
                <th className="px-6 py-4 font-semibold text-[11px] uppercase">User / Source</th>
                <th className="px-6 py-4 font-semibold text-[11px] uppercase">Event Query</th>
                <th className="px-6 py-4 font-semibold text-[11px] uppercase">Enforcement</th>
                <th className="px-6 py-4 font-semibold text-[11px] uppercase text-right">Remediation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {alerts.map((alert) => (
                <tr key={alert.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4 whitespace-nowrap text-xs text-slate-500">
                    {new Date(alert.timestamp).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-slate-900">{alert.user}</div>
                  </td>
                  <td className="px-6 py-4 max-w-md">
                    <p className="text-sm text-slate-700 truncate" title={alert.action}>
                      {alert.action.replace(/^(Block: |Flag: |Alert: )/, '')}
                    </p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(alert.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => handleAction(alert.id, 'Acknowledge')}
                        className="text-[11px] px-2 py-1 rounded border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-bold uppercase transition-colors"
                      >
                        Ack
                      </button>
                      <button 
                        onClick={() => handleAction(alert.id, 'Ignore')}
                        className="text-[11px] px-2 py-1 rounded border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 font-bold uppercase transition-colors"
                      >
                        Ignore
                      </button>
                      <button 
                        onClick={() => handleAction(alert.id, 'Create Rule')}
                        className="text-[11px] px-2 py-1 rounded border border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 font-bold uppercase transition-colors"
                      >
                        Rule
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {alerts.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                    <CheckCircle2 className="mx-auto w-10 h-10 text-emerald-500 mb-3" />
                    <p className="font-semibold text-slate-900">Zero active incidents</p>
                    <p className="text-sm mt-1">All alerts have been successfully remediated.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
