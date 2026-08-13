'use client';

import React, { useState } from 'react';
import { Sparkles, X, CheckCircle2, AlertTriangle, RefreshCw } from 'lucide-react';

interface SeedModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSeedSuccess: () => void;
}

export function SeedModal({ isOpen, onClose, onSeedSuccess }: SeedModalProps) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  if (!isOpen) return null;

  const handleRunSeed = async () => {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch('/api/graph/seed', { method: 'POST' });
      const data = await res.json();
      setResult(data);
      if (data.success) {
        onSeedSuccess();
      }
    } catch (err: any) {
      setResult({ success: false, message: `Failed to invoke seed API: ${err.message}` });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 dark:bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-800 w-full max-w-md rounded-3xl border border-slate-200 dark:border-slate-700 p-6 relative shadow-2xl transition-colors">
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-800">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Seed CognoDB Instance</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">Populate Realistic Graph Dataset</p>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="py-4 space-y-3">
          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
            This operation will execute parameterized openCypher batch queries (<code className="font-mono text-indigo-600 dark:text-indigo-300 font-bold">UNWIND $batch AS row CREATE ...</code>) to populate 25+ nodes and 24+ typed relationships into your CognoDB Cloud instance.
          </p>

          <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-400 font-mono">
            CLI Alternative: <span className="text-indigo-600 dark:text-indigo-300 font-bold">npm run seed</span>
          </div>

          {result && (
            <div
              className={`p-3 rounded-xl text-xs border ${
                result.success
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
                  : 'bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300'
              }`}
            >
              <div className="flex items-center gap-2 font-bold mb-1">
                {result.success ? <CheckCircle2 className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
                {result.success ? 'Seeding Completed Successfully!' : 'Notice'}
              </div>
              <p className="font-medium">{result.message}</p>
            </div>
          )}
        </div>

        <div className="mt-4 flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-700">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 text-xs font-semibold transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleRunSeed}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md shadow-indigo-600/30 transition-all disabled:opacity-50"
          >
            {loading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
            {loading ? 'Seeding Database...' : 'Run Seed Script'}
          </button>
        </div>
      </div>
    </div>
  );
}
