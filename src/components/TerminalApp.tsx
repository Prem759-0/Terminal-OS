import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../lib/store';

interface HistoryLine { text: string; isCommand: boolean; }

export const TerminalApp: React.FC = () => {
  const { state, setView, incrementCommands, resetData } = useApp();
  const [history, setHistory] = useState<HistoryLine[]>([{ text: 'DevOS Terminal v1.0.0. Type "help" for commands.', isCommand: false }]);
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => endRef.current?.scrollIntoView({ behavior: 'smooth' });
  useEffect(scrollToBottom, [history]);

  const handleCommand = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== 'Enter' || !input.trim()) return;
    
    const cmd = input.trim().toLowerCase();
    const newHistory = [...history, { text: `> ${cmd}`, isCommand: true }];
    incrementCommands();
    
    let response = '';
    switch (cmd) {
      case 'help': response = 'Commands: help, clear, stats, projects, snippets, reset'; break;
      case 'clear': setHistory([]); setInput(''); return;
      case 'stats': response = `Projects: ${state.projects.length} | Snippets: ${state.snippets.length} | Commands: ${state.commandsExecuted + 1}`; break;
      case 'projects': setView('projects'); return;
      case 'snippets': setView('snippets'); return;
      case 'reset': resetData(); response = 'SYSTEM RESET. DATA PURGED.'; break;
      default: response = `Command not found: ${cmd}`;
    }

    setHistory([...newHistory, { text: response, isCommand: false }]);
    setInput('');
  };

  return (
    <div className="h-full flex flex-col font-mono text-sm bg-[#050508] border border-white/10 rounded-xl overflow-hidden shadow-2xl">
      <div className="bg-surface py-2 px-4 flex gap-2 items-center border-b border-white/10">
        <div className="w-3 h-3 rounded-full bg-red-500"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
        <div className="w-3 h-3 rounded-full bg-green-500"></div>
        <span className="ml-2 text-xs text-muted">terminal@dev-os:~</span>
      </div>
      <div className="p-4 flex-1 overflow-y-auto custom-scrollbar">
        {history.map((line, i) => (
          <div key={i} className={`mb-1 ${line.isCommand ? 'text-white' : 'text-accent'}`}>
            {line.text}
          </div>
        ))}
        <div className="flex items-center mt-2">
          <span className="text-accent-emerald mr-2">➜</span>
          <span className="text-accent mr-2">~</span>
          <input
            autoFocus
            className="flex-1 bg-transparent outline-none text-white caret-accent"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleCommand}
            spellCheck={false}
          />
        </div>
        <div ref={endRef} />
      </div>
    </div>
  );
};
