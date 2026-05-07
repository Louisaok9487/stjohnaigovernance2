import React from 'react';
import { Shield, LayoutDashboard, Database, PlusCircle, AlertTriangle, FileText, BarChart3, BookOpen, ShieldCheck, Lock } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function Layout({ children, activeTab, onTabChange }: LayoutProps) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'registry', label: 'AI Registry', icon: Database },
    { id: 'intake', label: 'Request AI Tool', icon: PlusCircle },
    { id: 'alerts', label: 'Incident Alerts', icon: AlertTriangle },
    { id: 'rbac', label: 'Access Policies', icon: Lock },
    { id: 'cost', label: 'Cost Analytics', icon: BarChart3 },
    { id: 'prompts', label: 'Prompt Library', icon: BookOpen },
    { id: 'compliance', label: 'Regulatory Sandbox', icon: ShieldCheck },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900 flex-col md:flex-row font-sans">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-slate-900 text-slate-300 border-r border-slate-800 flex flex-col">
        <div className="p-6 flex items-center gap-3 border-b border-slate-800">
          <div className="w-8 h-8 rounded bg-indigo-500 flex items-center justify-center text-white">
            <Shield size={20} />
          </div>
          <h1 className="font-bold text-white tracking-tight text-[13px] leading-snug">
            Hato Hone St John<br/><span className="text-[11px] font-normal text-slate-400 uppercase tracking-wider">AI Governance Demo</span>
          </h1>
        </div>
        
        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1 px-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => onTabChange(item.id)}
                    className={cn(
                      "w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors",
                      isActive 
                        ? "bg-indigo-600 text-white font-medium" 
                        : "hover:bg-slate-800 text-slate-300"
                    )}
                  >
                    <Icon size={18} className={isActive ? "text-white" : "text-slate-400"} />
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
        
        <div className="p-4 border-t border-slate-800 text-xs">
          <p className="opacity-50">v1.2.0 Demo Build</p>
          <p className="mt-1 text-indigo-400 font-mono">Enterprise Edition</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-auto">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4">
            <h1 className="text-lg font-semibold">Model Registry & Compliance</h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">Systems Operational</span>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={() => onTabChange('intake')}
              className="px-4 py-2 bg-indigo-600 text-white rounded text-sm font-medium hover:bg-indigo-700 transition"
            >
              + Request New AI Tool
            </button>
            <div className="w-10 h-10 rounded-full bg-slate-200 border border-slate-300"></div>
          </div>
        </header>

        <div className="max-w-6xl mx-auto w-full p-6 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
