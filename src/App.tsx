import React, { useState, useEffect } from 'react';
import { useApp, ViewType } from './lib/store';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, LayoutDashboard, FolderKanban, Code2, Settings, Search, Command } from 'lucide-react';
import { Dashboard } from './components/Dashboard';
import { TerminalApp } from './components/TerminalApp';
import { ProjectsView, SnippetsView } from './components/ProjectsAndSnippets';

const Navigation: React.FC = () => {
  const { state, setView } = useApp();
  
  const navItems: { id: ViewType; icon: React.ElementType; label: string }[] = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'terminal', icon: Terminal, label: 'Terminal' },
    { id: 'projects', icon: FolderKanban, label: 'Projects' },
    { id: 'snippets', icon: Code2, label: 'Vault' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <nav className="w-64 glass-panel border-r border-white/10 flex flex-col z-10 p-4">
      <div className="flex items-center gap-3 px-2 py-4 mb-6 border-b border-white/10">
        <div className="w-8 h-8 rounded-lg bg-accent/20 border border-accent/50 flex items-center justify-center">
          <Terminal className="w-5 h-5 text-accent" />
        </div>
        <span className="font-bold tracking-wider font-mono">DEV_OS</span>
      </div>
      <div className="space-y-2 flex-1">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              state.view === item.id 
                ? 'bg-accent/10 text-accent shadow-[inset_0_0_10px_rgba(0,240,255,0.1)]' 
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium text-sm">{item.label}</span>
          </button>
        ))}
      </div>
      <div className="mt-auto px-2">
        <div className="text-xs font-mono text-muted flex items-center gap-2 bg-surface2 p-3 rounded-lg border border-white/5">
          <Command className="w-3 h-3" />
          <span>Press CMD+K for palette</span>
        </div>
      </div>
    </nav>
  );
};

export default function App() {
  const { state, resetData } = useApp();
  const [showPalette, setShowPalette] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setShowPalette(prev => !prev);
      }
      if (e.key === 'Escape') setShowPalette(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const renderView = () => {
    switch (state.view) {
      case 'dashboard': return <Dashboard />;
      case 'terminal': return <TerminalApp />;
      case 'projects': return <ProjectsView />;
      case 'snippets': return <SnippetsView />;
      case 'settings': return (
        <div className="max-w-xl">
          <h1 className="text-2xl font-bold mb-6">System Settings</h1>
          <div className="glass-panel p-6 rounded-2xl border border-red-500/20 bg-red-500/5">
            <h3 className="text-red-400 font-bold mb-2">Danger Zone</h3>
            <p className="text-sm text-gray-400 mb-4">Permanently delete all local storage data, including projects, snippets, and preferences.</p>
            <button onClick={resetData} className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg border border-red-500/50 hover:bg-red-500/40 transition-colors">
              Factory Reset System
            </button>
          </div>
        </div>
      );
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen w-full bg-background overflow-hidden relative">
      <Navigation />
      
      <main className="flex-1 p-8 overflow-y-auto custom-scrollbar relative z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={state.view}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="h-full max-w-7xl mx-auto"
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Command Palette Overlay */}
      <AnimatePresence>
        {showPalette && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center pt-[15vh]"
            onClick={() => setShowPalette(false)}
          >
            <motion.div 
              initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }}
              className="w-full max-w-lg glass-panel rounded-2xl overflow-hidden border border-white/20 shadow-2xl shadow-accent/10"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center px-4 py-3 border-b border-white/10 bg-surface">
                <Search className="w-5 h-5 text-muted mr-3" />
                <input autoFocus placeholder="Type a command or search..." className="flex-1 bg-transparent border-none outline-none text-white placeholder:text-muted" />
                <div className="text-xs bg-surface2 px-2 py-1 rounded text-muted font-mono border border-white/5">ESC</div>
              </div>
              <div className="p-2 space-y-1">
                <div className="text-xs font-semibold text-muted px-2 py-1 uppercase tracking-wider">Quick Actions</div>
                {['> Execute Terminal Command', 'Create New Project', 'Save Snippet', 'Toggle Theme'].map(action => (
                  <div key={action} className="px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-accent/20 hover:border-l-2 hover:border-accent rounded transition-colors cursor-pointer">
                    {action}
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
