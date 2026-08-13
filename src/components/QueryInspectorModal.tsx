'use client';

import React from 'react';
import { Code2, X, Check, Copy } from 'lucide-react';

interface QueryInspectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  cypher: string;
  title: string;
  explanation: string;
}

export function QueryInspectorModal({ isOpen, onClose, cypher, title, explanation }: QueryInspectorModalProps) {
  const [copied, setCopied] = React.useState(false);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(cypher);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 dark:bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-800 w-full max-w-2xl rounded-3xl border border-slate-200 dark:border-slate-700 p-6 relative overflow-hidden shadow-2xl transition-colors">
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">{title}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">CognoDB openCypher Parameterized Execution</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Code Snippet Box */}
        <div className="mt-4 relative rounded-2xl bg-slate-900 dark:bg-slate-950 p-4 font-mono text-xs text-indigo-300 dark:text-indigo-200 border border-slate-800 overflow-x-auto custom-scrollbar shadow-inner">
          <button
            onClick={handleCopy}
            className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] flex items-center gap-1 transition-colors border border-slate-700"
          >
            {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
          <pre>{cypher}</pre>
        </div>

        {/* Technical Explanation */}
        <div className="mt-4 p-4 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800">
          <h4 className="text-xs font-bold text-indigo-700 dark:text-indigo-300 mb-1">Why Graph Databases Excel Here:</h4>
          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium">{explanation}</p>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-colors shadow-md"
          >
            Close Inspector
          </button>
        </div>
      </div>
    </div>
  );
}
