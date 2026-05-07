import React from 'react';
import { Card, CardContent } from '@/src/components/ui/Card';
import { mockCostData } from '@/src/data/mockData';
import { ResponsiveContainer, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, Bar } from 'recharts';
import { BarChart3, TrendingUp, DollarSign } from 'lucide-react';

export function CostAnalytics() {
  const totalCost = mockCostData.reduce((acc, curr) => acc + curr.cost, 0);
  const totalTokens = mockCostData.reduce((acc, curr) => acc + curr.tokens, 0);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">Cost & Token Analytics</h2>
        <p className="text-slate-500 mt-1">Track API usage and billing metrics across departments.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
              <DollarSign size={20} />
            </div>
            <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Total Est. Cost</p>
          </div>
          <p className="text-3xl font-bold text-slate-900">${totalCost.toLocaleString()}</p>
          <p className="text-xs text-emerald-600 font-medium mt-1">↑ 12% vs last month</p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
              <BarChart3 size={20} />
            </div>
            <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Token Volume</p>
          </div>
          <p className="text-3xl font-bold text-slate-900">{totalTokens.toFixed(1)}M</p>
          <p className="text-xs text-emerald-600 font-medium mt-1">↑ 8% vs last month</p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-amber-50 rounded-lg text-amber-600">
              <TrendingUp size={20} />
            </div>
            <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Highest Spender</p>
          </div>
          <p className="text-3xl font-bold text-slate-900">Data Science</p>
          <p className="text-xs text-amber-600 font-medium mt-1">42% of total volume</p>
        </div>
      </div>

      <Card>
         <div className="p-4 border-b border-slate-100 bg-slate-50/50 rounded-t-xl">
          <h3 className="font-semibold text-slate-900">Departmental Breakdown</h3>
        </div>
        <CardContent className="p-6">
          <div className="h-[400px]">
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={mockCostData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                 <XAxis dataKey="department" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                 <YAxis yAxisId="left" orientation="left" stroke="#6366f1" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} tickFormatter={(value) => `$${value}`} />
                 <YAxis yAxisId="right" orientation="right" stroke="#10b981" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} tickFormatter={(value) => `${value}M`} />
                 <Tooltip 
                   contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                 />
                 <Legend wrapperStyle={{ paddingTop: '20px' }} />
                 <Bar yAxisId="left" dataKey="cost" name="Cost (USD)" fill="#6366f1" radius={[4, 4, 0, 0]} />
                 <Bar yAxisId="right" dataKey="tokens" name="Tokens (Millions)" fill="#10b981" radius={[4, 4, 0, 0]} />
               </BarChart>
             </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
