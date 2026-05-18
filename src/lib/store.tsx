import React, { createContext, useContext, useState, useEffect } from 'react';

export type ViewType = 'dashboard' | 'terminal' | 'projects' | 'snippets' | 'settings';

export interface Project {
  id: string; title: string; status: 'active' | 'completed' | 'archived'; progress: number; tags: string[];
}
export interface Snippet {
  id: string; title: string; language: string; code: string; category: string;
}
export interface AppState {
  view: ViewType;
  projects: Project[];
  snippets: Snippet[];
  commandsExecuted: number;
}

interface AppContextType {
  state: AppState;
  setView: (v: ViewType) => void;
  addProject: (p: Project) => void;
  deleteProject: (id: string) => void;
  addSnippet: (s: Snippet) => void;
  deleteSnippet: (id: string) => void;
  incrementCommands: () => void;
  resetData: () => void;
}

const defaultProjects: Project[] = [
  { id: '1', title: 'Quantum Encryption Lib', status: 'active', progress: 75, tags: ['Rust', 'Security'] },
  { id: '2', title: 'Neural Net Visualizer', status: 'active', progress: 40, tags: ['Python', 'WebGL'] },
  { id: '3', title: 'Legacy API Migration', status: 'completed', progress: 100, tags: ['Node.js', 'PostgreSQL'] },
];

const defaultSnippets: Snippet[] = [
  {
    id: 's1', title: 'Fast Inverse Square Root', language: 'cpp', category: 'Math',
    code: `float Q_rsqrt( float number )\n{\n  long i;\n  float x2, y;\n  const float threehalfs = 1.5F;\n\n  x2 = number * 0.5F;\n  y  = number;\n  i  = * ( long * ) &y;\n  i  = 0x5f3759df - ( i >> 1 );\n  y  = * ( float * ) &i;\n  y  = y * ( threehalfs - ( x2 * y * y ) );\n\n  return y;\n}`
  },
  {
    id: 's2', title: 'Async Data Fetcher', language: 'python', category: 'Network',
    code: `import asyncio\nimport aiohttp\n\nasync def fetch_data(urls):\n    async with aiohttp.ClientSession() as session:\n        tasks = [session.get(url) for url in urls]\n        responses = await asyncio.gather(*tasks)\n        return [await r.json() for r in responses]\n\n# Usage\n# asyncio.run(fetch_data(['https://api.dev/v1']))`
  }
];

const initialState: AppState = {
  view: 'dashboard',
  projects: defaultProjects,
  snippets: defaultSnippets,
  commandsExecuted: 0,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem('devOS_state');
    return saved ? JSON.parse(saved) : initialState;
  });

  useEffect(() => {
    localStorage.setItem('devOS_state', JSON.stringify(state));
  }, [state]);

  const update = (updates: Partial<AppState>) => setState(prev => ({ ...prev, ...updates }));

  const api: AppContextType = {
    state,
    setView: (view) => update({ view }),
    addProject: (p) => update({ projects: [...state.projects, p] }),
    deleteProject: (id) => update({ projects: state.projects.filter(p => p.id !== id) }),
    addSnippet: (s) => update({ snippets: [...state.snippets, s] }),
    deleteSnippet: (id) => update({ snippets: state.snippets.filter(s => s.id !== id) }),
    incrementCommands: () => update({ commandsExecuted: state.commandsExecuted + 1 }),
    resetData: () => {
      localStorage.removeItem('devOS_state');
      setState(initialState);
    }
  };

  return <AppContext.Provider value={api}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
