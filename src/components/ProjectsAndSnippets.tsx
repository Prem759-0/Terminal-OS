import React, { useState } from 'react';
import { useApp } from '../lib/store';
import { Card, Button, Badge } from './ui';
import { FolderPlus, Trash2, Copy, Check } from 'lucide-react';

export const ProjectsView: React.FC = () => {
  const { state, deleteProject } = useApp();
  
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Workspace</h1>
        <Button><FolderPlus className="w-4 h-4" /> New Project</Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {state.projects.map(p => (
          <Card key={p.id} className="flex flex-col relative group">
            <button onClick={() => deleteProject(p.id)} className="absolute top-4 right-4 text-muted hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity">
              <Trash2 className="w-4 h-4" />
            </button>
            <h3 className="text-lg font-semibold mb-2 pr-6">{p.title}</h3>
            <div className="flex gap-2 mb-4">
              {p.tags.map(t => <Badge key={t} color="emerald">{t}</Badge>)}
            </div>
            <div className="mt-auto pt-4 border-t border-white/10">
              <div className="flex justify-between text-xs text-muted mb-1 font-mono">
                <span>Progress</span>
                <span>{p.progress}%</span>
              </div>
              <div className="h-1.5 bg-surface rounded-full">
                <div className="h-full bg-accent rounded-full" style={{ width: `${p.progress}%` }} />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export const SnippetsView: React.FC = () => {
  const { state, deleteSnippet } = useApp();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyCode = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Code Vault</h1>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {state.snippets.map(s => (
          <Card key={s.id} className="flex flex-col !p-0 overflow-hidden">
            <div className="bg-surface2 px-4 py-3 flex justify-between items-center border-b border-white/5">
              <div className="flex items-center gap-3">
                <Badge color="purple">{s.language.toUpperCase()}</Badge>
                <span className="font-medium text-sm">{s.title}</span>
              </div>
              <div className="flex gap-2">
                <button onClick={() => copyCode(s.id, s.code)} className="text-muted hover:text-accent p-1 transition-colors">
                  {copiedId === s.id ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                </button>
                <button onClick={() => deleteSnippet(s.id)} className="text-muted hover:text-red-400 p-1 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="p-4 bg-[#0a0a0f] overflow-x-auto custom-scrollbar">
              <pre className="text-sm font-mono text-gray-300 leading-relaxed">
                <code>{s.code}</code>
              </pre>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
