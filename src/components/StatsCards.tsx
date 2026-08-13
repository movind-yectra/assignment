'use client';

import React from 'react';
import { GraphStats } from '@/types/graph';
import { Network, GitFork, ShieldAlert, DollarSign, ArrowUpRight } from 'lucide-react';

interface StatsCardsProps {
  stats: GraphStats | null;
  loading: boolean;
}

export function StatsCards({ stats, loading }: StatsCardsProps) {
  if (loading || !stats) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-28 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 animate-pulse p-5" />
        ))}
      </div>
    );
  }

  const formatCurrency = (val: number) => {
    if (val >= 1000000000) return `$${(val / 1000000000).toFixed(1)}B`;
    if (val >= 1000000) return `$${(val / 1000000).toFixed(1)}M`;
    return `$${val.toLocaleString()}`;
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Total Graph Nodes */}
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 relative overflow-hidden group shadow-xs">
        <div className="flex justify-between items-start mb-3">
          <div>
            <span className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Graph Nodes</span>
            <h3 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 mt-1">{stats.totalNodes}</h3>
          </div>
          <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform">
            <Network className="w-5 h-5" />
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5 mt-2">
          {Object.entries(stats.nodesByLabel || {}).map(([label, count]) => (
            <span key={label} className="text-[10px] px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 font-semibold border border-slate-200 dark:border-slate-700">
              {label}: <strong className="text-slate-900 dark:text-slate-100">{count}</strong>
            </span>
          ))}
        </div>
      </div>

      {/* Total Relationships */}
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 relative overflow-hidden group shadow-xs">
        <div className="flex justify-between items-start mb-3">
          <div>
            <span className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Graph Edges</span>
            <h3 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 mt-1">{stats.totalRelationships}</h3>
          </div>
          <div className="p-3 rounded-xl bg-cyan-50 dark:bg-cyan-950/60 border border-cyan-200 dark:border-cyan-800 text-cyan-600 dark:text-cyan-400 group-hover:scale-110 transition-transform">
            <GitFork className="w-5 h-5" />
          </div>
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-400 flex items-center gap-1 font-medium">
          <span className="text-cyan-600 dark:text-cyan-400 font-bold">Typed & Parameterized</span> Cypher Edges
        </p>
      </div>

      {/* At-Risk Suppliers */}
      <div className="bg-white dark:bg-slate-800 border border-amber-300 dark:border-amber-700/60 rounded-2xl p-5 relative overflow-hidden group shadow-xs">
        <div className="flex justify-between items-start mb-3">
          <div>
            <span className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider">High Risk Suppliers</span>
            <h3 className="text-3xl font-extrabold text-amber-700 dark:text-amber-300 mt-1">{stats.highRiskSuppliersCount}</h3>
          </div>
          <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 text-amber-600 dark:text-amber-400 group-hover:scale-110 transition-transform">
            <ShieldAlert className="w-5 h-5" />
          </div>
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">
          Suppliers with Risk Score &gt; 70 or Warning
        </p>
      </div>

      {/* Contract Revenue at Risk */}
      <div className="bg-white dark:bg-slate-800 border border-rose-300 dark:border-rose-700/60 rounded-2xl p-5 relative overflow-hidden group shadow-xs">
        <div className="flex justify-between items-start mb-3">
          <div>
            <span className="text-xs font-bold text-rose-700 dark:text-rose-400 uppercase tracking-wider">Contract Revenue at Risk</span>
            <h3 className="text-3xl font-extrabold text-rose-700 dark:text-rose-300 mt-1">{formatCurrency(stats.totalContractValueAtRisk)}</h3>
          </div>
          <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-400 group-hover:scale-110 transition-transform">
            <DollarSign className="w-5 h-5" />
          </div>
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-400 flex items-center gap-1 font-medium">
          <ArrowUpRight className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" /> Across multi-hop products
        </p>
      </div>
    </div>
  );
}
