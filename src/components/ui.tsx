import React from 'react';
import { motion } from 'framer-motion';

export const Card: React.FC<{children: React.ReactNode, className?: string}> = ({ children, className = '' }) => (
  <motion.div 
    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
    className={`glass-panel rounded-2xl p-6 transition-all hover:border-white/20 ${className}`}
  >
    {children}
  </motion.div>
);

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'danger' }> = ({ children, variant = 'primary', className = '', ...props }) => {
  const base = "px-4 py-2 rounded-lg font-medium transition-all duration-200 active:scale-95 flex items-center justify-center gap-2";
  const variants = {
    primary: "bg-accent/10 text-accent border border-accent/30 hover:bg-accent/20 hover:shadow-[0_0_15px_rgba(0,240,255,0.2)]",
    secondary: "bg-surface2 text-gray-300 hover:bg-white/10",
    danger: "bg-red-500/10 text-red-400 border border-red-500/30 hover:bg-red-500/20"
  };
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export const Badge: React.FC<{children: React.ReactNode, color?: 'accent' | 'emerald' | 'purple'}> = ({ children, color = 'accent' }) => {
  const colors = {
    accent: 'bg-accent/10 text-accent border-accent/20',
    emerald: 'bg-accent-emerald/10 text-accent-emerald border-accent-emerald/20',
    purple: 'bg-accent-purple/10 text-accent-purple border-accent-purple/20'
  };
  return (
    <span className={`px-2 py-1 text-xs rounded-md border ${colors[color]}`}>
      {children}
    </span>
  );
};
