import { NextResponse } from 'next/server';
import { runCypher, isConfiguredForLiveDB, getCognoDBConfig } from '@/lib/cognodb';
import { getMockStats } from '@/lib/mockData';

export async function GET() {
  try {
    if (!isConfiguredForLiveDB()) {
      return NextResponse.json(getMockStats());
    }

    const config = getCognoDBConfig();

    // Query 1: Total node and relationship count
    const totalNodesRes = await runCypher<{ count: number }>('MATCH (n) RETURN count(n) as count');
    const totalRelsRes = await runCypher<{ count: number }>('MATCH ()-[r]->() RETURN count(r) as count');

    // Query 2: Breakdown of nodes by label
    const labelsRes = await runCypher<{ label: string; count: number }>(`
      MATCH (n) 
      RETURN labels(n)[0] as label, count(n) as count
    `);

    // Query 3: High risk suppliers
    const highRiskSuppliersRes = await runCypher<{ count: number }>(`
      MATCH (s:Supplier) 
      WHERE s.riskScore >= 70 OR s.status = 'Disrupted' OR s.status = 'Warning'
      RETURN count(s) as count
    `);

    // Query 4: Total customer contract value at risk
    const atRiskRevenueRes = await runCypher<{ totalAtRisk: number }>(`
      MATCH (s:Supplier)-[:SUPPLIES|PART_OF|USED_IN*1..3]->(p:Product)-[:ORDERED_BY]->(c:Customer)
      WHERE s.riskScore >= 70 OR s.status = 'Disrupted'
      RETURN sum(c.contractValue) as totalAtRisk
    `);

    const nodesByLabel: Record<string, number> = {};
    labelsRes.records.forEach((row) => {
      if (row.label) nodesByLabel[row.label] = row.count;
    });

    return NextResponse.json({
      totalNodes: totalNodesRes.records[0]?.count || 0,
      totalRelationships: totalRelsRes.records[0]?.count || 0,
      nodesByLabel,
      highRiskSuppliersCount: highRiskSuppliersRes.records[0]?.count || 0,
      impactedProductsCount: nodesByLabel['Product'] || 0,
      totalContractValueAtRisk: atRiskRevenueRes.records[0]?.totalAtRisk || 0,
      isLiveConnection: true,
      dbUri: config.uri,
    });
  } catch (error: any) {
    console.warn('[Stats API] CognoDB unavailable, falling back to mock stats:', error.message);
    const mockStats = getMockStats();
    return NextResponse.json({
      ...mockStats,
      fallbackWarning: 'CognoDB database unreachable. Displaying fallback dataset.',
    });
  }
}
