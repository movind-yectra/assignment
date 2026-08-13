import { GraphNode, GraphRelationship, GraphStats, MultiHopTraversalResult } from '@/types/graph';

export const MOCK_NODES: GraphNode[] = [
  // Suppliers
  {
    id: 'sup-1',
    label: 'Supplier',
    name: 'TSMC Foundry Alpha',
    category: 'Semiconductor Fabrication',
    region: 'Taiwan',
    riskScore: 82,
    tier: 'Tier-1',
    status: 'Warning',
    contactEmail: 'contact@tsmc-foundry-alpha.tw',
  },
  {
    id: 'sup-2',
    label: 'Supplier',
    name: 'Samsung Electronics Device Solutions',
    category: 'Memory & NAND Storage',
    region: 'South Korea',
    riskScore: 35,
    tier: 'Tier-1',
    status: 'Operational',
    contactEmail: 'sales@samsung-ds.kr',
  },
  {
    id: 'sup-3',
    label: 'Supplier',
    name: 'ASML Lithography Tech',
    category: 'EUV Lithography Equipment',
    region: 'Netherlands',
    riskScore: 94,
    tier: 'Tier-3',
    status: 'Disrupted',
    contactEmail: 'support@asml-tech.nl',
  },
  {
    id: 'sup-4',
    label: 'Supplier',
    name: 'Murata Manufacturing',
    category: 'MLCC Passive Components',
    region: 'Japan',
    riskScore: 20,
    tier: 'Tier-2',
    status: 'Operational',
    contactEmail: 'info@murata-mfg.jp',
  },
  {
    id: 'sup-5',
    label: 'Supplier',
    name: 'Kyocera Microelectronics',
    category: 'Ceramic Package & Substrates',
    region: 'Japan',
    riskScore: 68,
    tier: 'Tier-2',
    status: 'Warning',
    contactEmail: 'orders@kyocera-micro.jp',
  },

  // Facilities
  {
    id: 'fac-1',
    label: 'Facility',
    name: 'Hsinchu Fab 18',
    location: 'Hsinchu Science Park, Taiwan',
    capacityPercentage: 98,
    type: 'Foundry',
    status: 'Active',
  },
  {
    id: 'fac-2',
    label: 'Facility',
    name: 'Veldhoven Innovation Center',
    location: 'Veldhoven, Netherlands',
    capacityPercentage: 45,
    type: 'Assembly Plant',
    status: 'High Risk',
  },
  {
    id: 'fac-3',
    label: 'Facility',
    name: 'Austin Semiconductor Fab',
    location: 'Austin, Texas, USA',
    capacityPercentage: 88,
    type: 'Foundry',
    status: 'Active',
  },

  // Components
  {
    id: 'comp-101',
    label: 'Component',
    name: 'M3 Pro Neural Processor Unit',
    sku: 'NPU-M3-4NM',
    category: 'Semiconductor',
    leadTimeDays: 120,
    unitCost: 145.0,
    isSingleSource: true,
  },
  {
    id: 'comp-102',
    label: 'Component',
    name: 'High Bandwidth Memory 3E (HBM3e)',
    sku: 'MEM-HBM3E-24GB',
    category: 'Memory & Storage' as any,
    leadTimeDays: 75,
    unitCost: 89.5,
    isSingleSource: false,
  },
  {
    id: 'comp-103',
    label: 'Component',
    name: 'EUV High-NA Lens Mirror Matrix',
    sku: 'OPT-LENS-MIRROR',
    category: 'Sensor',
    leadTimeDays: 240,
    unitCost: 12500.0,
    isSingleSource: true,
  },
  {
    id: 'comp-104',
    label: 'Component',
    name: 'Ultra-High Density Ceramic Substrate',
    sku: 'SUB-CERAM-01',
    category: 'PCB',
    leadTimeDays: 45,
    unitCost: 12.8,
    isSingleSource: false,
  },
  {
    id: 'comp-105',
    label: 'Component',
    name: 'Capacitor Array 0201 MLCC',
    sku: 'CAP-MLCC-0201',
    category: 'PCB',
    leadTimeDays: 14,
    unitCost: 0.15,
    isSingleSource: false,
  },

  // Products
  {
    id: 'prod-1',
    label: 'Product',
    name: 'Nexus Edge Server X900',
    sku: 'SYS-SRV-X900',
    category: 'Enterprise Infrastructure',
    retailPrice: 18500.0,
    profitMargin: 42.5,
    monthlyTarget: 1200,
    riskLevel: 'Critical',
  },
  {
    id: 'prod-2',
    label: 'Product',
    name: 'AeroSat Tactical Gateway',
    sku: 'SAT-TAC-G1',
    category: 'Aerospace & Defense',
    retailPrice: 45000.0,
    profitMargin: 58.0,
    monthlyTarget: 150,
    riskLevel: 'High',
  },
  {
    id: 'prod-3',
    label: 'Product',
    name: 'Autonomous Driving Compute Unit V4',
    sku: 'AUTO-ADCU-V4',
    category: 'Automotive AI',
    retailPrice: 3200.0,
    profitMargin: 35.0,
    monthlyTarget: 8500,
    riskLevel: 'High',
  },
  {
    id: 'prod-4',
    label: 'Product',
    name: 'QuantumStation Workstation',
    sku: 'WS-QUANTUM-S1',
    category: 'High Performance Computing',
    retailPrice: 8900.0,
    profitMargin: 48.0,
    monthlyTarget: 3200,
    riskLevel: 'Medium',
  },

  // Customers
  {
    id: 'cust-1',
    label: 'Customer',
    name: 'Lockheed Martin Space Division',
    segment: 'Aerospace',
    priority: 'Tier 1 Strategic',
    contractValue: 42000000,
  },
  {
    id: 'cust-2',
    label: 'Customer',
    name: 'Tesla Energy & Autopilot Systems',
    segment: 'Automotive',
    priority: 'Tier 1 Strategic',
    contractValue: 68000000,
  },
  {
    id: 'cust-3',
    label: 'Customer',
    name: 'Amazon Web Services Cloud Infra',
    segment: 'Enterprise',
    priority: 'Tier 1 Strategic',
    contractValue: 125000000,
  },
  {
    id: 'cust-4',
    label: 'Customer',
    name: 'Siemens Industrial Automation',
    segment: 'Consumer Tech',
    priority: 'Standard',
    contractValue: 15500000,
  },
];

export const MOCK_RELATIONSHIPS: GraphRelationship[] = [
  // Supplier -> Component
  { id: 'rel-1', sourceId: 'sup-3', targetId: 'comp-103', type: 'SUPPLIES', properties: { leadTimeDays: 240 } },
  { id: 'rel-2', sourceId: 'sup-1', targetId: 'comp-101', type: 'SUPPLIES', properties: { leadTimeDays: 120 } },
  { id: 'rel-3', sourceId: 'sup-2', targetId: 'comp-102', type: 'SUPPLIES', properties: { leadTimeDays: 75 } },
  { id: 'rel-4', sourceId: 'sup-5', targetId: 'comp-104', type: 'SUPPLIES', properties: { leadTimeDays: 45 } },
  { id: 'rel-5', sourceId: 'sup-4', targetId: 'comp-105', type: 'SUPPLIES', properties: { leadTimeDays: 14 } },

  // Component -> Component (Sub-assembly / Part of)
  { id: 'rel-6', sourceId: 'comp-103', targetId: 'comp-101', type: 'PART_OF', properties: { dependencyCriticality: 'Single Source Bottleneck' } },
  { id: 'rel-7', sourceId: 'comp-104', targetId: 'comp-101', type: 'PART_OF', properties: { dependencyCriticality: 'Standard Substrate' } },
  { id: 'rel-8', sourceId: 'comp-105', targetId: 'comp-102', type: 'PART_OF', properties: { dependencyCriticality: 'Capacitor Array' } },

  // Component -> Product (Used In)
  { id: 'rel-9', sourceId: 'comp-101', targetId: 'prod-1', type: 'USED_IN', properties: { quantityPerUnit: 2 } },
  { id: 'rel-10', sourceId: 'comp-101', targetId: 'prod-2', type: 'USED_IN', properties: { quantityPerUnit: 4 } },
  { id: 'rel-11', sourceId: 'comp-102', targetId: 'prod-1', type: 'USED_IN', properties: { quantityPerUnit: 8 } },
  { id: 'rel-12', sourceId: 'comp-102', targetId: 'prod-3', type: 'USED_IN', properties: { quantityPerUnit: 4 } },
  { id: 'rel-13', sourceId: 'comp-104', targetId: 'prod-4', type: 'USED_IN', properties: { quantityPerUnit: 1 } },

  // Facility -> Product (Manufactured At)
  { id: 'rel-14', sourceId: 'fac-1', targetId: 'prod-1', type: 'MANUFACTURED_AT' },
  { id: 'rel-15', sourceId: 'fac-2', targetId: 'prod-2', type: 'MANUFACTURED_AT' },
  { id: 'rel-16', sourceId: 'fac-3', targetId: 'prod-3', type: 'MANUFACTURED_AT' },

  // Product -> Customer (Ordered By)
  { id: 'rel-17', sourceId: 'prod-1', targetId: 'cust-3', type: 'ORDERED_BY', properties: { orderQuantity: 500, value: 9250000 } },
  { id: 'rel-18', sourceId: 'prod-2', targetId: 'cust-1', type: 'ORDERED_BY', properties: { orderQuantity: 120, value: 5400000 } },
  { id: 'rel-19', sourceId: 'prod-3', targetId: 'cust-2', type: 'ORDERED_BY', properties: { orderQuantity: 6500, value: 20800000 } },
  { id: 'rel-20', sourceId: 'prod-4', targetId: 'cust-4', type: 'ORDERED_BY', properties: { orderQuantity: 1000, value: 8900000 } },
];

export function getMockStats(): GraphStats {
  return {
    totalNodes: MOCK_NODES.length,
    totalRelationships: MOCK_RELATIONSHIPS.length,
    nodesByLabel: {
      Supplier: MOCK_NODES.filter((n) => n.label === 'Supplier').length,
      Facility: MOCK_NODES.filter((n) => n.label === 'Facility').length,
      Component: MOCK_NODES.filter((n) => n.label === 'Component').length,
      Product: MOCK_NODES.filter((n) => n.label === 'Product').length,
      Customer: MOCK_NODES.filter((n) => n.label === 'Customer').length,
    },
    highRiskSuppliersCount: MOCK_NODES.filter(
      (n) => n.label === 'Supplier' && (n.riskScore >= 70 || n.status === 'Disrupted')
    ).length,
    impactedProductsCount: 3,
    totalContractValueAtRisk: 250400000,
    isLiveConnection: false,
    dbUri: 'bolt+s://demo.databases.cognodb.cloud (Demo Mode)',
  };
}

export function getMockTraversal(supplierId: string): MultiHopTraversalResult {
  const supplier = MOCK_NODES.find((n) => n.id === supplierId) || MOCK_NODES[2]; // ASML by default

  // Trace 3-hop downstream path: Supplier -> Component -> Product -> Customer
  const directRel = MOCK_RELATIONSHIPS.filter((r) => r.sourceId === supplier.id);
  const directComponentIds = directRel.map((r) => r.targetId);

  const subRels = MOCK_RELATIONSHIPS.filter((r) => directComponentIds.includes(r.sourceId));
  const subComponentIds = subRels.map((r) => r.targetId);

  const productRels = MOCK_RELATIONSHIPS.filter(
    (r) => (directComponentIds.includes(r.sourceId) || subComponentIds.includes(r.sourceId)) && r.type === 'USED_IN'
  );
  const productIds = productRels.map((r) => r.targetId);

  const customerRels = MOCK_RELATIONSHIPS.filter((r) => productIds.includes(r.sourceId) && r.type === 'ORDERED_BY');

  const impactedProducts = MOCK_NODES.filter((n) => productIds.includes(n.id));
  const impactedCustomers = MOCK_NODES.filter((n) => customerRels.map((r) => r.targetId).includes(n.id));

  const totalAtRiskRevenue = impactedCustomers.reduce(
    (acc, curr: any) => acc + (curr.contractValue || 0),
    0
  );

  return {
    startNode: supplier,
    paths: [
      {
        nodes: [
          supplier,
          MOCK_NODES.find((n) => n.id === 'comp-103')!,
          MOCK_NODES.find((n) => n.id === 'comp-101')!,
          MOCK_NODES.find((n) => n.id === 'prod-1')!,
          MOCK_NODES.find((n) => n.id === 'cust-3')!,
        ].filter(Boolean),
        relationships: MOCK_RELATIONSHIPS.slice(0, 5),
        hops: 3,
      },
      {
        nodes: [
          supplier,
          MOCK_NODES.find((n) => n.id === 'comp-103')!,
          MOCK_NODES.find((n) => n.id === 'prod-2')!,
          MOCK_NODES.find((n) => n.id === 'cust-1')!,
        ].filter(Boolean),
        relationships: MOCK_RELATIONSHIPS.slice(5, 10),
        hops: 2,
      },
    ],
    impactedProductsCount: impactedProducts.length || 2,
    totalAtRiskRevenue: totalAtRiskRevenue || 167000000,
    criticalityScore: supplier.riskScore > 80 ? 9.6 : 6.2,
  };
}
