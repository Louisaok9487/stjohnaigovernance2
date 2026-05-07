import React, { useState } from 'react';
import { Card } from '@/src/components/ui/Card';
import { BookOpen, Copy, CheckCircle2, Search } from 'lucide-react';
import { mockPrompts } from '@/src/data/mockData';

export function PromptLibrary() {
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredPrompts = mockPrompts.filter(p => 
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Prompt Library</h2>
          <p className="text-slate-500 mt-1">Approved, security-vetted prompt templates for enterprise use.</p>
        </div>
      </div>

      <div className="relative max-w-md w-full">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input 
          type="text" 
          placeholder="Search templates..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredPrompts.map((prompt) => (
          <Card key={prompt.id} className="flex flex-col overflow-hidden">
            <div className="p-4 border-b border-slate-100 bg-slate-50 flex justify-between items-start">
              <div>
                <span className="text-[10px] uppercase font-bold text-indigo-600 tracking-wider bg-indigo-50 px-2 py-1 rounded">
                  {prompt.department}
                </span>
                <h3 className="font-bold text-slate-900 mt-2">{prompt.title}</h3>
                <p className="text-xs text-slate-500 mt-1">{prompt.description}</p>
              </div>
              <div className="p-2 bg-indigo-100 text-indigo-700 rounded-full shrink-0">
                 <BookOpen size={18} />
              </div>
            </div>
            <div className="p-4 flex-1 bg-white relative group">
              <pre className="text-sm text-slate-700 whitespace-pre-wrap font-sans leading-relaxed">
                {prompt.prompt}
              </pre>
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={() => handleCopy(prompt.id, prompt.prompt)}
                  className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded shadow-sm transition-colors"
                >
                  {copiedId === prompt.id ? (
                    <><CheckCircle2 size={14} className="text-emerald-500"/> Copied</>
                  ) : (
                    <><Copy size={14} /> Copy</>
                  )}
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
