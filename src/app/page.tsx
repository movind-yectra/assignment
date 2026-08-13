'use client';

import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { StatsCards } from '@/components/StatsCards';
import { MultiHopExplorer } from '@/components/MultiHopExplorer';
import { NodeGrid } from '@/components/NodeGrid';
import { QueryInspectorModal } from '@/components/QueryInspectorModal';
import { SeedModal } from '@/components/SeedModal';
import { GraphStats } from '@/types/graph';
import { Sparkles, ShieldCheck, Cpu, Code2, Network } from 'lucide-react';

export default function DashboardPage() {
  const [stats, setStats] = useState<GraphStats | null>(null);
  const [loadingStats, setLoadingStats] = useState(true);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  // Inspector Modal state
  const [isInspectorOpen, setIsInspectorOpen] = useState(false);
  const [inspectorData, setInspectorData] = useState({ cypher: '', title: '', explanation: '' });

  // Seed Modal state
  const [isSeedModalOpen, setIsSeedModalOpen] = useState(false);

  const applyTheme = (t: 'dark' | 'light') => {
    setTheme(t);
    localStorage.setItem('theme', t);
    if (t === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  };

  useEffect(() => {
    const savedTheme = (localStorage.getItem('theme') as 'dark' | 'light') || 'dark';
    applyTheme(savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    applyTheme(newTheme);
  };

  const fetchStats = async () => {
    setLoadingStats(true);
    try {
      const res = await fetch('/api/graph/stats');
      const data = await res.json();
      setStats(data);
    } catch (err) {
      console.error('Error fetching stats:', err);
    } finally {
      setLoadingStats(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, [refreshTrigger]);

  const handleRefresh = () => {
    setRefreshTrigger((prev) => prev + 1);
  };

  const handleOpenQueryModal = (cypher: string, title: string, explanation: string) => {
    setInspectorData({ cypher, title, explanation });
    setIsInspectorOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200">
      {/* Navigation Header */}
      <Navbar 
        onRefresh={handleRefresh} 
        onOpenSeed={() => setIsSeedModalOpen(true)} 
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Hero & Architectural Banner */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 relative overflow-hidden shadow-xs transition-colors">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              Wexa AI CognoDB Take-Home Assignment
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
              Global Supply Chain Risk & Multi-Hop Traversal Graph
            </h1>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400 font-medium">
              Explore how disruption at a Tier-3 supplier (e.g. photolithography equipment) cascades downstream through semiconductor fabrication, sub-components, assembly facilities, end products, and enterprise customer contracts using CognoDB openCypher.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-semibold pt-4 border-t border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400">
            <span className="flex items-center gap-1.5 font-bold">
              <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              100% Parameterized Cypher
            </span>
            <span className="flex items-center gap-1.5 font-bold">
              <Network className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
              Multi-Hop Bolt Protocol
            </span>
            <span className="flex items-center gap-1.5 font-bold">
              <Cpu className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              Neo4j Driver v5/v6
            </span>
          </div>
        </div>

        {/* Overview Stats Cards */}
        <StatsCards stats={stats} loading={loadingStats} />

        {/* Main Multi-Hop Graph Traversal Engine */}
        <MultiHopExplorer onOpenQueryModal={handleOpenQueryModal} />

        {/* Search & Filterable Node Explorer */}
        <section className="space-y-4 pt-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">
                Graph Nodes & Entities Explorer
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Search and inspect nodes across typed Cypher labels
              </p>
            </div>
            <button
              onClick={() =>
                handleOpenQueryModal(
                  `MATCH (n) WHERE ($label IS NULL OR labels(n)[0] = $label)\nAND ($search IS NULL OR toLower(n.name) CONTAINS toLower($search))\nRETURN n LIMIT 100;`,
                  'Parameterized Node Search & Filtering Cypher Query',
                  'Uses parameterized MATCH and property filtering in Cypher over CognoDB.'
                )
              }
              className="flex items-center gap-1.5 text-xs text-indigo-700 dark:text-indigo-300 hover:underline font-mono transition-colors font-semibold"
            >
              <Code2 className="w-3.5 h-3.5" /> View Node Query
            </button>
          </div>
          <NodeGrid refreshTrigger={refreshTrigger} />
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 py-6 text-center text-xs text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-900 transition-colors">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 NexusSupply • Wexa AI CognoDB Take-Home Assignment Submission</p>
          <div className="flex items-center gap-4 text-slate-600 dark:text-slate-400 font-medium">
            <span>Neo4j Driver</span>
            <span>•</span>
            <span>CognoDB Cloud</span>
            <span>•</span>
            <span>Next.js App Router</span>
          </div>
        </div>
      </footer>

      {/* Query Inspector Modal */}
      <QueryInspectorModal
        isOpen={isInspectorOpen}
        onClose={() => setIsInspectorOpen(false)}
        cypher={inspectorData.cypher}
        title={inspectorData.title}
        explanation={inspectorData.explanation}
      />

      {/* Seed Modal */}
      <SeedModal
        isOpen={isSeedModalOpen}
        onClose={() => setIsSeedModalOpen(false)}
        onSeedSuccess={handleRefresh}
      />
    </div>
  );
}
