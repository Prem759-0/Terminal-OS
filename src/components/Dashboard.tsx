import React, { useState, useEffect } from 'react';
import { useApp } from '../lib/store';
import { Card } from './ui';
import { Terminal, Code, Activity, Cpu } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { state } = useApp();
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const stats = [
    { label: 'Active Projects', value: state.projects.filter(p => p.status === 'active').length, icon: Activity, color: 'text-accent' },
    { label: 'Saved Snippets', value: state.snippets.length, icon: Code, color: 'text-accent-purple' },
    { label: 'Commands Executed', value: state.commandsExecuted, icon: Terminal, color: 'text-accent-emerald' },
    { label: 'System Load', value: '14%', icon: Cpu, color: 'text-gray-400' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Welcome Back, Developer</h1>
          <p className="text-muted font-mono text-sm">SYS_STATUS: ONLINE | LATENCY: 12ms</p>
        </div>
        <div className="text-right font-mono glass-panel px-4 py-2 rounded-lg">
          <div className="text-xl text-accent neon-text">{time.toLocaleTimeString()}</div>
          <div className="text-xs text-muted">{time.toLocaleDateString()}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <Card key={i} className="flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <span className="text-muted text-sm font-medium">{stat.label}</span>
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
            <span className="text-3xl font-bold font-mono">{stat.value}</span>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-xl font-semibold mb-4">Recent Projects</h2>
          <div className="space-y-4">
            {state.projects.slice(0,3).map(p => (
              <div key={p.id} className="p-3 bg-surface2 rounded-lg border border-white/5 flex justify-between items-center">
                <div>
                  <div className="font-medium">{p.title}</div>
                  <div className="text-xs text-muted font-mono mt-1">{p.progress}% Complete</div>
                </div>
                <div className="w-24 h-2 bg-surface rounded-full overflow-hidden">
                  <div className="h-full bg-accent" style={{ width: `${p.progress}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <h2 className="text-xl font-semibold mb-4">System Activity</h2>
          <div className="font-mono text-sm space-y-2 text-muted">
            <p className="flex gap-2"><span className="text-accent-emerald">[INFO]</span> <span>Environment sync completed.</span></p>
            <p className="flex gap-2"><span className="text-accent">[EXEC]</span> <span>Background tasks initialized.</span></p>
            <p className="flex gap-2"><span className="text-accent-purple">[DATA]</span> <span>LocalStorage verified.</span></p>
            <p className="flex gap-2"><span className="text-yellow-400">[WARN]</span> <span>Memory optimization recommended.</span></p>
          </div>
        </Card>
      </div>
    </div>
  );
};
