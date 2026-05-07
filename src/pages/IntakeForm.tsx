import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/Card';
import { Shield, ArrowRight, AlertTriangle, Info } from 'lucide-react';

export function IntakeForm() {
  const [formData, setFormData] = useState({
    name: '',
    vendor: '',
    purpose: '',
    processPii: false,
    processFinancial: false,
    publicCloud: true,
  });

  const [submitted, setSubmitted] = useState(false);

  // Epic 3.2: Rules Engine
  const calculateRisk = () => {
    let risk = 'Low';
    if (formData.processPii || formData.processFinancial) risk = 'High';
    else if (formData.publicCloud) risk = 'Medium';
    return risk;
  };

  const currentRisk = calculateRisk();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto mt-10">
        <Card className="text-center py-10">
          <CardContent className="flex flex-col items-center space-y-4">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center">
              <Shield className="text-emerald-600" size={32} />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">Request Submitted</h2>
            <p className="text-slate-500 max-w-md">
              Your request for {formData.name} has been logged in the AI Registry as "Under Review".
            </p>
            <div className="mt-6 p-4 bg-slate-50 rounded-lg shrink-0 text-left border border-slate-100 w-full max-w-sm">
              <p className="text-sm text-slate-500 mb-1">Preliminary Risk Score</p>
              <div className="flex items-center gap-2 font-semibold text-lg">
                {currentRisk === 'High' && <span className="text-red-600 flex items-center gap-2"><AlertTriangle size={20} /> High Risk</span>}
                {currentRisk === 'Medium' && <span className="text-amber-600">Medium Risk</span>}
                {currentRisk === 'Low' && <span className="text-emerald-600">Low Risk</span>}
              </div>
            </div>
            <button 
              onClick={() => setSubmitted(false)}
              className="mt-4 text-indigo-600 hover:text-indigo-800 font-medium text-sm"
            >
              Submit another request
            </button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">Request AI Tool Approval</h2>
        <p className="text-slate-500 mt-1">Complete this intake form to register a new AI system for corporate use.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
            <CardDescription>Details about the vendor and the specific tool.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Tool Name *</label>
                <input 
                  required
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" 
                  placeholder="e.g. ChatGPT Enterprise" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Vendor / Provider *</label>
                <input 
                  required
                  type="text" 
                  value={formData.vendor}
                  onChange={(e) => setFormData({...formData, vendor: e.target.value})}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" 
                  placeholder="e.g. OpenAI" 
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Business Purpose *</label>
              <textarea 
                required
                rows={3}
                value={formData.purpose}
                onChange={(e) => setFormData({...formData, purpose: e.target.value})}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" 
                placeholder="Describe how this tool will be used in your daily workflows..." 
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Data Privacy & Risk Assessment</CardTitle>
            <CardDescription>Automated risk categorization based on data exposure.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <label className="flex items-start gap-3 p-3 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={formData.processPii}
                  onChange={(e) => setFormData({...formData, processPii: e.target.checked})}
                  className="mt-1 w-4 h-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500" 
                />
                <div>
                  <p className="text-sm font-medium text-slate-900">Will this process PII (Personally Identifiable Information)?</p>
                  <p className="text-xs text-slate-500">e.g. Customer names, emails, addresses, health data.</p>
                </div>
              </label>

              <label className="flex items-start gap-3 p-3 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={formData.processFinancial}
                  onChange={(e) => setFormData({...formData, processFinancial: e.target.checked})}
                  className="mt-1 w-4 h-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500" 
                />
                <div>
                  <p className="text-sm font-medium text-slate-900">Will this process financial or strictly confidential data?</p>
                  <p className="text-xs text-slate-500">e.g. Source code, unreleased earnings, trade secrets.</p>
                </div>
              </label>

              <label className="flex items-start gap-3 p-3 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={formData.publicCloud}
                  onChange={(e) => setFormData({...formData, publicCloud: e.target.checked})}
                  className="mt-1 w-4 h-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500" 
                />
                <div>
                  <p className="text-sm font-medium text-slate-900">Is this a public cloud/SaaS model?</p>
                  <p className="text-xs text-slate-500">Uncheck only if running locally or in a dedicated VPC.</p>
                </div>
              </label>
            </div>

            <div className="mt-6 p-4 rounded-lg bg-slate-50 border border-slate-100 flex items-start gap-3">
              <Info className="text-indigo-500 shrink-0" size={20} />
              <div>
                <p className="text-sm font-medium text-slate-900">Dynamic Risk Score</p>
                <p className="text-sm text-slate-600 mt-1">Based on your selections, this tool represents a <strong className={
                  currentRisk === 'High' ? 'text-red-600' : currentRisk === 'Medium' ? 'text-amber-600' : 'text-emerald-600'
                }>{currentRisk} Risk</strong>. This will determine the approval workflow required.</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end gap-3">
          <button type="button" className="px-5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg transition-colors">
            Save Draft
          </button>
          <button type="submit" className="px-5 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors flex items-center gap-2 shadow-sm">
            Submit for Review
            <ArrowRight size={16} />
          </button>
        </div>
      </form>
    </div>
  );
}
