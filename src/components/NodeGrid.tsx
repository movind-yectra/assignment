'use client';

import React, { useState, useEffect } from 'react';
import { GraphNode } from '@/types/graph';
import { 
  Search, 
  Building2, 
  Cpu, 
  Server, 
  Users, 
  AlertCircle, 
  Layers,
  X
} from 'lucide-react';

interface NodeGridProps {
  refreshTrigger: number;
}

export function NodeGrid({ refreshTrigger }: NodeGridProps) {
  const [nodes, setNodes] = useState<GraphNode[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedLabel, setSelectedLabel] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(null);

  const fetchNodes = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (selectedLabel !== 'ALL') params.append('label', selectedLabel);
      if (searchQuery.trim()) params.append('search', searchQuery.trim());

      const res = await fetch(`/api/graph/nodes?${params.toString()}`);
      const data = await res.json();
      setNodes(data.nodes || []);
    } catch (err) {
      console.error('Failed to fetch nodes:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNodes();
  }, [selectedLabel, searchQuery, refreshTrigger]);

  const labels = ['ALL', 'Supplier', 'Facility', 'Component', 'Product', 'Customer'];

  const getNodeIcon = (label: string) => {
    switch (label) {
      case 'Supplier': return <Building2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />;
      case 'Facility': return <Building2 className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />;
      case 'Component': return <Cpu className="w-4 h-4 text-amber-600 dark:text-amber-400" />;
      case 'Product': return <Server className="w-4 h-4 text-purple-600 dark:text-purple-400" />;
      case 'Customer': return <Users className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />;
      default: return <Layers className="w-4 h-4 text-slate-500 dark:text-slate-400" />;
    }
  };

  const getStatusBadge = (node: any) => {
    if (node.status === 'Disrupted' || node.riskLevel === 'Critical' || node.status === 'High Risk') {
      return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 border border-rose-300 dark:border-rose-800">High Risk</span>;
    }
    if (node.status === 'Warning' || node.riskLevel === 'High') {
      return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border border-amber-300 dark:border-amber-800">Warning</span>;
    }
    return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">Normal</span>;
  };

  return (
    <div className="space-y-6">
      {/* Search & Label Filters Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-colors shadow-xs">
        {/* Label Filters */}
        <div className="flex flex-wrap items-center gap-1.5">
          {labels.map((lbl) => (
            <button
              key={lbl}
              onClick={() => setSelectedLabel(lbl)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedLabel === lbl
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 border border-slate-200 dark:border-slate-700'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="relative min-w-[260px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search nodes by name, SKU, or category..."
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-medium"
          />
        </div>
      </div>

      {/* Nodes Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-40 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 animate-pulse p-5" />
          ))}
        </div>
      ) : nodes.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {nodes.map((node) => (
            <div
              key={node.id}
              onClick={() => setSelectedNode(node)}
              className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-700 cursor-pointer hover:border-indigo-500 dark:hover:border-indigo-500 hover:shadow-lg hover:-translate-y-1 transition-all group"
            >
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 group-hover:scale-110 transition-transform">
                    {getNodeIcon(node.label)}
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold tracking-wider text-slate-600 dark:text-slate-400 uppercase">{node.label}</span>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-1">
                      {node.name}
                    </h4>
                  </div>
                </div>
                {getStatusBadge(node)}
              </div>

              {/* Specific Property Specs */}
              <div className="space-y-1.5 text-xs pt-2.5 border-t border-slate-200 dark:border-slate-700">
                {node.sku && (
                  <p className="flex justify-between font-mono text-[11px]">
                    <span className="text-slate-600 dark:text-slate-400 font-medium">SKU:</span>
                    <span className="text-slate-900 dark:text-slate-200 font-semibold">{node.sku}</span>
                  </p>
                )}
                {node.category && (
                  <p className="flex justify-between text-[11px]">
                    <span className="text-slate-600 dark:text-slate-400 font-medium">Category:</span>
                    <span className="text-slate-900 dark:text-slate-200 font-semibold">{node.category}</span>
                  </p>
                )}
                {node.riskScore !== undefined && (
                  <p className="flex justify-between text-[11px]">
                    <span className="text-slate-600 dark:text-slate-400 font-medium">Risk Score:</span>
                    <span className={`font-bold ${node.riskScore > 70 ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
                      {node.riskScore} / 100
                    </span>
                  </p>
                )}
                {node.retailPrice !== undefined && (
                  <p className="flex justify-between text-[11px]">
                    <span className="text-slate-600 dark:text-slate-400 font-medium">Retail Price:</span>
                    <span className="text-slate-900 dark:text-slate-100 font-bold">${node.retailPrice.toLocaleString()}</span>
                  </p>
                )}
                {node.contractValue !== undefined && (
                  <p className="flex justify-between text-[11px]">
                    <span className="text-slate-600 dark:text-slate-400 font-medium">Contract Value:</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">${(node.contractValue / 1000000).toFixed(1)}M</span>
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="py-16 text-center bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
          <AlertCircle className="w-8 h-8 text-slate-400 dark:text-slate-500 mx-auto mb-2" />
          <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">No Graph Nodes Found</h4>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Try adjusting your filter label or search query.</p>
        </div>
      )}

      {/* Node Details Modal */}
      {selectedNode && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 dark:bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 w-full max-w-lg rounded-3xl border border-slate-200 dark:border-slate-700 p-6 relative shadow-2xl">
            <button
              onClick={() => setSelectedNode(null)}
              className="absolute top-4 right-4 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white text-sm p-2 rounded-lg bg-slate-100 dark:bg-slate-700"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800">
                {getNodeIcon(selectedNode.label)}
              </div>
              <div>
                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase">{selectedNode.label} Node</span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">{selectedNode.name}</h3>
              </div>
            </div>

            <div className="space-y-2 text-xs bg-slate-50 dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-700 font-mono">
              <p className="text-slate-600 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700 pb-2 mb-2 font-sans font-bold">Properties (Cypher Node Key-Values):</p>
              {Object.entries(selectedNode).map(([key, val]) => (
                <div key={key} className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400 font-medium">{key}:</span>
                  <span className="text-slate-900 dark:text-slate-100 font-semibold">{String(val)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
