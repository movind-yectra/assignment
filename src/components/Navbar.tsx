'use client';

import React, { useState, useEffect } from 'react';
import { Database, RefreshCw, Server, Sparkles, CheckCircle2, AlertTriangle, Sun, Moon } from 'lucide-react';

interface NavbarProps {
  onRefresh: () => void;
  onOpenSeed: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export function Navbar({ onRefresh, onOpenSeed, theme, onToggleTheme }: NavbarProps) {
  const [health, setHealth] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchHealth = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/graph/health');
      const data = await res.json();
      setHealth(data);
    } catch {
      setHealth({ status: 'demo', isLive: false, message: 'Offline / Demo Mode' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHealth();
  }, []);

  return (
    <header className="sticky top-0 z-50 header-solid bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-4 transition-colors">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Brand Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-cyan-400 p-0.5 flex items-center justify-center shadow-md">
            <div className="w-full h-full bg-white dark:bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Database className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-bold text-xl tracking-tight text-slate-900 dark:text-slate-100">
                NexusSupply
              </h1>
              <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                CognoDB Graph
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Supply Chain Risk & Multi-Hop Traversal Explorer
            </p>
          </div>
        </div>

        {/* Database Status Indicator & Actions */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Health Badge */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs">
            <Server className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400" />
            <span className="text-slate-600 dark:text-slate-400">Database:</span>
            {loading ? (
              <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <RefreshCw className="w-3 h-3 animate-spin" /> Checking...
              </span>
            ) : health?.isLive ? (
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" /> CognoDB Live
                {health?.latencyMs && <span className="text-slate-500 dark:text-slate-400 text-[10px]">({health.latencyMs}ms)</span>}
              </span>
            ) : (
              <span className="text-amber-600 dark:text-amber-400 font-semibold flex items-center gap-1.5" title={health?.message}>
                <AlertTriangle className="w-3.5 h-3.5" /> Demo Mode (Mock Graph)
              </span>
            )}
          </div>

          {/* Theme Toggle Button */}
          <button
            onClick={onToggleTheme}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 text-xs font-semibold transition-colors"
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-indigo-600" />
                <span>Dark</span>
              </>
            )}
          </button>

          {/* Seed Button */}
          <button
            onClick={onOpenSeed}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 text-xs font-semibold transition-all shadow-xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            Seed Database
          </button>

          {/* Refresh Action */}
          <button
            onClick={() => {
              fetchHealth();
              onRefresh();
            }}
            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 transition-colors"
            title="Refresh Graph Data"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
