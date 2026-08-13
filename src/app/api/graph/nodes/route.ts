import { NextRequest, NextResponse } from 'next/server';
import { runCypher, isConfiguredForLiveDB } from '@/lib/cognodb';
import { MOCK_NODES, MOCK_RELATIONSHIPS } from '@/lib/mockData';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const label = searchParams.get('label') || undefined;
  const search = searchParams.get('search') || undefined;
  const minRisk = searchParams.get('minRisk') ? parseInt(searchParams.get('minRisk')!) : undefined;

  try {
    if (!isConfiguredForLiveDB()) {
      return NextResponse.json(filterMockNodes(label, search, minRisk));
    }

    // Parameterized Cypher query
    let cypher = 'MATCH (n) WHERE 1=1';
    const params: Record<string, any> = {};

    if (label && label !== 'ALL') {
      cypher += ' AND labels(n)[0] = $label';
      params.label = label;
    }

    if (search && search.trim() !== '') {
      cypher += ' AND (toLower(n.name) CONTAINS toLower($search) OR toLower(n.category) CONTAINS toLower($search) OR toLower(n.sku) CONTAINS toLower($search))';
      params.search = search.trim();
    }

    if (minRisk !== undefined && !isNaN(minRisk)) {
      cypher += ' AND n.riskScore >= $minRisk';
      params.minRisk = minRisk;
    }

    cypher += ' RETURN n LIMIT 100';

    const result = await runCypher<{ n: any }>(cypher, params);
    const nodes = result.records.map((r) => r.n);

    // Fetch relationships between these returned nodes
    const nodeIds = nodes.map((n) => n.id).filter(Boolean);
    let relationships: any[] = [];

    if (nodeIds.length > 0) {
      const relResult = await runCypher<{ r: any; sourceId: string; targetId: string }>(
        `MATCH (a)-[r]->(b) 
         WHERE a.id IN $nodeIds AND b.id IN $nodeIds 
         RETURN r, a.id as sourceId, b.id as targetId`,
        { nodeIds }
      );
      relationships = relResult.records.map((rec) => ({
        ...rec.r,
        sourceId: rec.sourceId,
        targetId: rec.targetId,
      }));
    }

    return NextResponse.json({
      nodes,
      relationships,
      totalCount: nodes.length,
      isLive: true,
    });
  } catch (error: any) {
    console.warn('[Nodes API] CognoDB unavailable, serving mock filtered nodes:', error.message);
    return NextResponse.json(filterMockNodes(label, search, minRisk));
  }
}

function filterMockNodes(label?: string, search?: string, minRisk?: number) {
  let nodes = [...MOCK_NODES];

  if (label && label !== 'ALL') {
    nodes = nodes.filter((n) => n.label === label);
  }

  if (search && search.trim() !== '') {
    const q = search.toLowerCase().trim();
    nodes = nodes.filter(
      (n) =>
        n.name.toLowerCase().includes(q) ||
        (n.category && n.category.toLowerCase().includes(q)) ||
        (n.sku && n.sku.toLowerCase().includes(q))
    );
  }

  if (minRisk !== undefined && !isNaN(minRisk)) {
    nodes = nodes.filter((n) => (n as any).riskScore !== undefined && (n as any).riskScore >= minRisk);
  }

  const nodeIds = nodes.map((n) => n.id);
  const relationships = MOCK_RELATIONSHIPS.filter(
    (r) => nodeIds.includes(r.sourceId) && nodeIds.includes(r.targetId)
  );

  return {
    nodes,
    relationships,
    totalCount: nodes.length,
    isLive: false,
  };
}
