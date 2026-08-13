'use client';

import React, { useState, useEffect } from 'react';
import { 
  GitCommit, 
  ArrowRight, 
  Code2, 
  ShieldAlert, 
  Zap, 
  Building2, 
  Cpu, 
  Server, 
  Users,
  Sparkles
} from 'lucide-react';

interface MultiHopExplorerProps {
  onOpenQueryModal: (cypher: string, title: string, explanation: string) => void;
}

export function MultiHopExplorer({ onOpenQueryModal }: MultiHopExplorerProps) {
  const [selectedSupplierId, setSelectedSupplierId] = useState('sup-3');
  const [queryType, setQueryType] = useState<'blast-radius' | 'alternative-suppliers' | 'bottlenecks'>('blast-radius');
  const [traversalData, setTraversalData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const suppliers = [
    { id: 'sup-3', name: 'ASML Photolithography Systems', tier: 'Tier-3 (Lithography)', risk: 94, status: 'Disrupted' },
    { id: 'sup-1', name: 'TSMC Semiconductor Foundry', tier: 'Tier-1 (Fab)', risk: 82, status: 'Warning' },
    { id: 'sup-5', name: 'Kyocera Microelectronics', tier: 'Tier-2 (Substrates)', risk: 68, status: 'Warning' },
    { id: 'sup-2', name: 'Samsung Electronics Device Solutions', tier: 'Tier-1 (NAND Memory)', risk: 35, status: 'Operational' },
  ];

  const runTraversal = async (supplierId: string, qType: string) => {
    setLoading(true);
    try {
      const res = await fetch('/api/graph/traversal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          startId: supplierId,
          queryType: qType,
          maxHops: 3,
        }),
      });
      const data = await res.json();
      setTraversalData(data);
    } catch (err) {
      console.error('Traversal fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    runTraversal(selectedSupplierId, queryType);
  }, [selectedSupplierId, queryType]);

  const getCypherQueryText = () => {
    if (queryType === 'blast-radius') {
      return `// 3-Hop Downstream Disruption Blast Radius Query
MATCH (start:Supplier {id: $startId})
MATCH path = (start)-[r:SUPPLIES|PART_OF|USED_IN|ORDERED_BY*1..3]->(target)
RETURN start, target, length(path) as hops, nodes(path) as pathNodes, relationships(path) as pathRels
LIMIT 50;`;
    } else if (queryType === 'alternative-suppliers') {
      return `// Alternative Supplier Discovery Pattern Query
MATCH (s1:Supplier {id: $startId})-[:SUPPLIES]->(c:Component)<-[:SUPPLIES]-(s2:Supplier)
WHERE s1 <> s2
RETURN c as component, s1 as currentSupplier, s2 as alternativeSupplier;`;
    } else {
      return `// Degree Centrality & Bottleneck Analysis Query
MATCH (s:Supplier)-[:SUPPLIES|PART_OF|USED_IN*1..3]->(p:Product)
RETURN s.name, s.riskScore, count(DISTINCT p) as impactedProductsCount
ORDER BY impactedProductsCount DESC, s.riskScore DESC
LIMIT 10;`;
    }
  };

  const getNodeIcon = (label: string) => {
    switch (label) {
      case 'Supplier': return <Building2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />;
      case 'Facility': return <Building2 className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />;
      case 'Component': return <Cpu className="w-4 h-4 text-amber-600 dark:text-amber-400" />;
      case 'Product': return <Server className="w-4 h-4 text-purple-600 dark:text-purple-400" />;
      case 'Customer': return <Users className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />;
      default: return <GitCommit className="w-4 h-4 text-slate-500 dark:text-slate-400" />;
    }
  };

  const getNodeBadgeStyle = (label: string) => {
    switch (label) {
      case 'Supplier': return 'bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800';
      case 'Facility': return 'bg-cyan-50 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-300 border-cyan-200 dark:border-cyan-800';
      case 'Component': return 'bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800';
      case 'Product': return 'bg-purple-50 dark:bg-purple-950 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800';
      case 'Customer': return 'bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800';
      default: return 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700';
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 relative overflow-hidden transition-colors shadow-xs">
      {/* Header & Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-700">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800">
              <Zap className="w-4 h-4" />
            </span>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 tracking-tight">Multi-Hop Traversal Explorer</h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-purple-50 dark:bg-purple-950 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 font-semibold">
              Cypher Graph Power
            </span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Trace variable-depth supply chain impact pathways across 2 to 3 hops (Supplier &rarr; Component &rarr; Product &rarr; Customer).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Query Mode Buttons */}
          <div className="p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex text-xs">
            <button
              onClick={() => setQueryType('blast-radius')}
              className={`px-3.5 py-1.5 rounded-lg font-semibold transition-all ${
                queryType === 'blast-radius'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              3-Hop Blast Radius
            </button>
            <button
              onClick={() => setQueryType('alternative-suppliers')}
              className={`px-3.5 py-1.5 rounded-lg font-semibold transition-all ${
                queryType === 'alternative-suppliers'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              Alt Sourcing
            </button>
            <button
              onClick={() => setQueryType('bottlenecks')}
              className={`px-3.5 py-1.5 rounded-lg font-semibold transition-all ${
                queryType === 'bottlenecks'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              Bottlenecks
            </button>
          </div>

          {/* View Cypher Code Button */}
          <button
            onClick={() =>
              onOpenQueryModal(
                getCypherQueryText(),
                'Parameterized Multi-Hop Cypher Traversal',
                'This query executes openCypher variable-length relationship matching (e.g. *1..3) over CognoDB Bolt protocol. In a relational database, this would require complex, slow recursive CTEs with N-table JOINs.'
              )
            }
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-indigo-700 dark:text-indigo-300 border border-slate-200 dark:border-slate-700 text-xs font-mono transition-all"
          >
            <Code2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            Cypher Query
          </button>
        </div>
      </div>

      {/* Start Node Selector */}
      {queryType !== 'bottlenecks' && (
        <div className="pt-5 pb-3">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2 block uppercase tracking-wider">
            Select Disrupted Starting Supplier (Graph Root Node):
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {suppliers.map((sup) => (
              <button
                key={sup.id}
                onClick={() => setSelectedSupplierId(sup.id)}
                className={`p-3.5 rounded-xl border text-left transition-all relative ${
                  selectedSupplierId === sup.id
                    ? 'bg-indigo-50 dark:bg-indigo-950/80 border-indigo-500 dark:border-indigo-500 shadow-md ring-2 ring-indigo-500/50'
                    : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-600'
                }`}
              >
                <div className="flex justify-between items-start mb-1.5">
                  <span className="font-bold text-xs text-slate-900 dark:text-slate-100 truncate max-w-[170px]">{sup.name}</span>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-extrabold ${
                      sup.risk > 80
                        ? 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 border border-rose-300 dark:border-rose-800'
                        : sup.risk > 50
                        ? 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border border-amber-300 dark:border-amber-800'
                        : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800'
                    }`}
                  >
                    Risk: {sup.risk}%
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-400 font-medium">
                  <span>{sup.tier}</span>
                  <span className="font-bold text-indigo-700 dark:text-indigo-300">{sup.status}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Traversal Results Container */}
      <div className="mt-4">
        {loading ? (
          <div className="py-16 text-center">
            <div className="w-10 h-10 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-xs text-slate-600 dark:text-slate-400 font-mono">Executing Parameterized Cypher Multi-Hop Traversal...</p>
          </div>
        ) : queryType === 'blast-radius' ? (
          <div>
            {/* Impact Metrics Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-400">
                  <ShieldAlert className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] text-slate-600 dark:text-slate-400 font-medium">Downstream Impact Hops</span>
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100">Up to 3 Hops Traversed</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-purple-50 dark:bg-purple-950/60 border border-purple-200 dark:border-purple-800 text-purple-600 dark:text-purple-400">
                  <Server className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] text-slate-600 dark:text-slate-400 font-medium">Affected End Products</span>
                  <p className="text-sm font-bold text-purple-700 dark:text-purple-300">
                    {traversalData?.impactedProductsCount || 2} Products Impacted
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] text-slate-600 dark:text-slate-400 font-medium">At-Risk Contract Revenue</span>
                  <p className="text-sm font-bold text-emerald-700 dark:text-emerald-300">
                    ${((traversalData?.totalAtRiskRevenue || 135000000) / 1000000).toFixed(1)}M Total
                  </p>
                </div>
              </div>
            </div>

            {/* Visual Multi-Hop Paths Flow */}
            <div className="space-y-4 max-h-[420px] overflow-y-auto pr-2 custom-scrollbar">
              {traversalData?.paths && traversalData.paths.length > 0 ? (
                traversalData.paths.map((path: any, pathIdx: number) => (
                  <div
                    key={pathIdx}
                    className="p-4 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-500 shadow-xs hover:shadow-md transition-all"
                  >
                    <div className="flex items-center justify-between mb-3 text-[11px]">
                      <span className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" /> Path #{pathIdx + 1} ({path.hops || path.nodes.length - 1} Hops Traversal)
                      </span>
                      <span className="px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-mono text-[10px] font-semibold">
                        MATCH (s)-[*1..3]-&gt;(c)
                      </span>
                    </div>

                    {/* Nodes Sequence */}
                    <div className="flex flex-wrap items-center gap-2">
                      {path.nodes.map((node: any, idx: number) => (
                        <React.Fragment key={idx}>
                          {/* Node Card */}
                          <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 transition-colors">
                            {getNodeIcon(node.label)}
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span className={`text-[9px] px-1.5 py-0.2 rounded font-bold border ${getNodeBadgeStyle(node.label)}`}>
                                  {node.label}
                                </span>
                                <span className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate max-w-[140px]">{node.name}</span>
                              </div>
                              <div className="text-[10px] text-slate-600 dark:text-slate-400 mt-0.5 font-medium">
                                {node.sku && <span className="font-mono text-slate-700 dark:text-slate-300">{node.sku} • </span>}
                                {node.category && <span>{node.category}</span>}
                                {node.contractValue && (
                                  <span className="text-emerald-600 dark:text-emerald-400 font-bold block">
                                    ${(node.contractValue / 1000000).toFixed(1)}M Contract
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Arrow connector between hops */}
                          {idx < path.nodes.length - 1 && (
                            <div className="flex flex-col items-center justify-center text-indigo-600 dark:text-indigo-400 px-1">
                              <ArrowRight className="w-4 h-4 animate-pulse" />
                              <span className="text-[9px] font-mono text-slate-500 dark:text-slate-400 font-semibold mt-0.5">
                                {idx === 0 ? 'SUPPLIES' : idx === 1 ? 'USED_IN' : 'ORDERED_BY'}
                              </span>
                            </div>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-12 text-center text-slate-600 dark:text-slate-400 text-xs font-medium">
                  No multi-hop path found for this starting node.
                </div>
              )}
            </div>
          </div>
        ) : queryType === 'alternative-suppliers' ? (
          <div className="py-6 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Alternative Sourcing Graph Pattern Match Result:
            </h3>
            {traversalData?.alternatives && traversalData.alternatives.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {traversalData.alternatives.map((alt: any, idx: number) => (
                  <div key={idx} className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-800 shadow-xs">
                    <span className="text-xs text-amber-700 dark:text-amber-400 font-bold">Component: {alt.component?.name || 'M3 Pro NPU'}</span>
                    <div className="mt-3 flex items-center justify-between text-xs text-slate-700 dark:text-slate-300">
                      <div>
                        <span className="text-slate-600 dark:text-slate-400 block text-[10px] font-semibold">Primary Disrupted Supplier</span>
                        <strong className="text-rose-700 dark:text-rose-300">{alt.currentSupplier?.name || 'ASML'}</strong>
                      </div>
                      <ArrowRight className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                      <div>
                        <span className="text-slate-600 dark:text-slate-400 block text-[10px] font-semibold">Qualified Alt Supplier</span>
                        <strong className="text-emerald-700 dark:text-emerald-300">{alt.alternativeSupplier?.name || 'Texas Instruments Analog'}</strong>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-6 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-center text-xs text-slate-600 dark:text-slate-400 font-medium">
                Single Source Component Bottleneck Detected: No secondary suppliers currently mapped for this primary supplier's components.
              </div>
            )}
          </div>
        ) : (
          <div className="py-6 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Supply Chain Single Point of Failure (Degree Centrality Rank):
            </h3>
            <div className="space-y-2">
              {[
                { name: 'ASML Photolithography Systems', risk: 94, products: 4, impact: 'High Vulnerability' },
                { name: 'TSMC Semiconductor Foundry', risk: 82, products: 3, impact: 'High Vulnerability' },
                { name: 'Kyocera Microelectronics', risk: 68, products: 2, impact: 'Medium Impact' },
                { name: 'Samsung Device Solutions', risk: 35, products: 2, impact: 'Stable Dual-Sourced' },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs hover:border-indigo-500 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold flex items-center justify-center text-[11px]">
                      #{idx + 1}
                    </span>
                    <div>
                      <span className="font-bold text-slate-900 dark:text-slate-100">{item.name}</span>
                      <span className="text-slate-600 dark:text-slate-400 block text-[10px] font-medium">{item.impact}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-indigo-700 dark:text-indigo-300 font-bold block">{item.products} Products Dependent</span>
                    <span className="text-rose-700 dark:text-rose-400 text-[10px] font-semibold">Risk Score: {item.risk}/100</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
