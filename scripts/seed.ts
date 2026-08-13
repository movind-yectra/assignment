import neo4j from 'neo4j-driver';
import * as dotenv from 'dotenv';
import path from 'path';

// Load .env.local variables for standalone script execution
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

const uri = process.env.COGNODB_URI || 'bolt+s://demo.databases.cognodb.cloud';
const user = process.env.COGNODB_USER || 'cognodb';
const password = process.env.COGNODB_PASSWORD || '';
const database = process.env.COGNODB_DATABASE || 'neo4j';

export const SEED_NODES = {
  suppliers: [
    {
      id: 'sup-1',
      name: 'TSMC Semiconductor Foundry',
      category: 'Advanced Silicon Fabrication',
      region: 'Taiwan',
      riskScore: 82,
      tier: 'Tier-1',
      status: 'Warning',
      contactEmail: 'sales@tsmc-foundry.tw',
    },
    {
      id: 'sup-2',
      name: 'Samsung Electronics Device Solutions',
      category: 'NAND Flash & Memory',
      region: 'South Korea',
      riskScore: 35,
      tier: 'Tier-1',
      status: 'Operational',
      contactEmail: 'b2b@samsung-ds.kr',
    },
    {
      id: 'sup-3',
      name: 'ASML Photolithography Systems',
      category: 'EUV Lithography Machinery',
      region: 'Netherlands',
      riskScore: 94,
      tier: 'Tier-3',
      status: 'Disrupted',
      contactEmail: 'global-support@asml.nl',
    },
    {
      id: 'sup-4',
      name: 'Murata Manufacturing',
      category: 'MLCC Passive Components',
      region: 'Japan',
      riskScore: 22,
      tier: 'Tier-2',
      status: 'Operational',
      contactEmail: 'component-orders@murata.jp',
    },
    {
      id: 'sup-5',
      name: 'Kyocera Microelectronics',
      category: 'Ceramic Packaging & Substrates',
      region: 'Japan',
      riskScore: 68,
      tier: 'Tier-2',
      status: 'Warning',
      contactEmail: 'micro@kyocera.jp',
    },
    {
      id: 'sup-6',
      name: 'Infineon Automotive Electronics',
      category: 'Power Semiconductors & MOSFETs',
      region: 'Germany',
      riskScore: 40,
      tier: 'Tier-1',
      status: 'Operational',
      contactEmail: 'automotive@infineon.de',
    },
    {
      id: 'sup-7',
      name: 'Texas Instruments Analog',
      category: 'Precision PMIC & Amplifiers',
      region: 'USA',
      riskScore: 28,
      tier: 'Tier-1',
      status: 'Operational',
      contactEmail: 'support@ti.com',
    },
  ],
  facilities: [
    {
      id: 'fac-1',
      name: 'Hsinchu Fab 18 Cleanroom',
      location: 'Hsinchu Science Park, Taiwan',
      capacityPercentage: 96,
      type: 'Foundry',
      status: 'Active',
    },
    {
      id: 'fac-2',
      name: 'Veldhoven R&D Assembly Center',
      location: 'Veldhoven, Netherlands',
      capacityPercentage: 42,
      type: 'Assembly Plant',
      status: 'High Risk',
    },
    {
      id: 'fac-3',
      name: 'Austin Fab & Test Site',
      location: 'Austin, Texas, USA',
      capacityPercentage: 88,
      type: 'Foundry',
      status: 'Active',
    },
    {
      id: 'fac-4',
      name: 'Dresden Automotive Chip Hub',
      location: 'Dresden, Germany',
      capacityPercentage: 91,
      type: 'Assembly Plant',
      status: 'Active',
    },
  ],
  components: [
    {
      id: 'comp-101',
      name: 'M3 Pro Neural Processor Engine',
      sku: 'NPU-M3-4NM',
      category: 'Semiconductor',
      leadTimeDays: 120,
      unitCost: 145.0,
      isSingleSource: true,
    },
    {
      id: 'comp-102',
      name: 'High Bandwidth Memory 3E (HBM3e)',
      sku: 'MEM-HBM3E-24GB',
      category: 'Memory & Storage',
      leadTimeDays: 75,
      unitCost: 89.5,
      isSingleSource: false,
    },
    {
      id: 'comp-103',
      name: 'EUV High-NA Lens Mirror Matrix',
      sku: 'OPT-LENS-MIRROR',
      category: 'Sensor',
      leadTimeDays: 240,
      unitCost: 12500.0,
      isSingleSource: true,
    },
    {
      id: 'comp-104',
      name: 'Ultra-High Density Ceramic Substrate',
      sku: 'SUB-CERAM-01',
      category: 'PCB',
      leadTimeDays: 45,
      unitCost: 12.8,
      isSingleSource: false,
    },
    {
      id: 'comp-105',
      name: '0201 Surface-Mount MLCC Capacitor',
      sku: 'CAP-MLCC-0201',
      category: 'PCB',
      leadTimeDays: 14,
      unitCost: 0.15,
      isSingleSource: false,
    },
    {
      id: 'comp-106',
      name: 'Automotive Grade Power Management IC',
      sku: 'PMIC-AUTO-V9',
      category: 'Semiconductor',
      leadTimeDays: 60,
      unitCost: 8.4,
      isSingleSource: false,
    },
  ],
  products: [
    {
      id: 'prod-1',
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
      name: 'QuantumStation Workstation',
      sku: 'WS-QUANTUM-S1',
      category: 'High Performance Computing',
      retailPrice: 8900.0,
      profitMargin: 48.0,
      monthlyTarget: 3200,
      riskLevel: 'Medium',
    },
  ],
  customers: [
    {
      id: 'cust-1',
      name: 'Lockheed Martin Defense Systems',
      segment: 'Aerospace',
      priority: 'Tier 1 Strategic',
      contractValue: 42000000,
    },
    {
      id: 'cust-2',
      name: 'Tesla Energy & Autopilot Systems',
      segment: 'Automotive',
      priority: 'Tier 1 Strategic',
      contractValue: 68000000,
    },
    {
      id: 'cust-3',
      name: 'Amazon Web Services Infrastructure',
      segment: 'Enterprise',
      priority: 'Tier 1 Strategic',
      contractValue: 125000000,
    },
    {
      id: 'cust-4',
      name: 'Siemens Industrial Automation',
      segment: 'Consumer Tech',
      priority: 'Standard',
      contractValue: 15500000,
    },
  ],
};

export const SEED_RELATIONSHIPS = [
  // Supplier -> Component (SUPPLIES)
  { fromId: 'sup-3', toId: 'comp-103', type: 'SUPPLIES', props: { leadTimeDays: 240, reliabilityScore: 0.85 } },
  { fromId: 'sup-1', toId: 'comp-101', type: 'SUPPLIES', props: { leadTimeDays: 120, reliabilityScore: 0.98 } },
  { fromId: 'sup-2', toId: 'comp-102', type: 'SUPPLIES', props: { leadTimeDays: 75, reliabilityScore: 0.95 } },
  { fromId: 'sup-5', toId: 'comp-104', type: 'SUPPLIES', props: { leadTimeDays: 45, reliabilityScore: 0.91 } },
  { fromId: 'sup-4', toId: 'comp-105', type: 'SUPPLIES', props: { leadTimeDays: 14, reliabilityScore: 0.99 } },
  { fromId: 'sup-6', toId: 'comp-106', type: 'SUPPLIES', props: { leadTimeDays: 60, reliabilityScore: 0.96 } },
  { fromId: 'sup-7', toId: 'comp-106', type: 'SUPPLIES', props: { leadTimeDays: 50, reliabilityScore: 0.97 } }, // Alternate supplier!

  // Component -> Component (PART_OF)
  { fromId: 'comp-103', toId: 'comp-101', type: 'PART_OF', props: { dependencyType: 'Critical Optical Component' } },
  { fromId: 'comp-104', toId: 'comp-101', type: 'PART_OF', props: { dependencyType: 'Substrate Layer' } },
  { fromId: 'comp-105', toId: 'comp-102', type: 'PART_OF', props: { dependencyType: 'Capacitor Array' } },

  // Component -> Product (USED_IN)
  { fromId: 'comp-101', toId: 'prod-1', type: 'USED_IN', props: { quantityPerUnit: 2 } },
  { fromId: 'comp-101', toId: 'prod-2', type: 'USED_IN', props: { quantityPerUnit: 4 } },
  { fromId: 'comp-102', toId: 'prod-1', type: 'USED_IN', props: { quantityPerUnit: 8 } },
  { fromId: 'comp-102', toId: 'prod-3', type: 'USED_IN', props: { quantityPerUnit: 4 } },
  { fromId: 'comp-104', toId: 'prod-4', type: 'USED_IN', props: { quantityPerUnit: 1 } },
  { fromId: 'comp-106', toId: 'prod-3', type: 'USED_IN', props: { quantityPerUnit: 6 } },

  // Facility -> Product (MANUFACTURED_AT)
  { fromId: 'fac-1', toId: 'prod-1', type: 'MANUFACTURED_AT', props: { shiftCount: 3 } },
  { fromId: 'fac-2', toId: 'prod-2', type: 'MANUFACTURED_AT', props: { shiftCount: 2 } },
  { fromId: 'fac-3', toId: 'prod-3', type: 'MANUFACTURED_AT', props: { shiftCount: 3 } },
  { fromId: 'fac-4', toId: 'prod-4', type: 'MANUFACTURED_AT', props: { shiftCount: 2 } },

  // Product -> Customer (ORDERED_BY)
  { fromId: 'prod-1', toId: 'cust-3', type: 'ORDERED_BY', props: { orderQuantity: 500, value: 9250000 } },
  { fromId: 'prod-2', toId: 'cust-1', type: 'ORDERED_BY', props: { orderQuantity: 120, value: 5400000 } },
  { fromId: 'prod-3', toId: 'cust-2', type: 'ORDERED_BY', props: { orderQuantity: 6500, value: 20800000 } },
  { fromId: 'prod-4', toId: 'cust-4', type: 'ORDERED_BY', props: { orderQuantity: 1000, value: 8900000 } },
];

export async function runSeedGraphData(): Promise<{ success: boolean; nodesCreated: number; relsCreated: number; message: string }> {
  console.log('⚡ Starting CognoDB Graph Seed Process...');
  console.log(`Connecting to: ${uri}`);

  if (!password || uri.includes('demo.databases.cognodb.cloud')) {
    return {
      success: false,
      nodesCreated: 0,
      relsCreated: 0,
      message: 'Skipping live seed: COGNODB_PASSWORD not set or using placeholder URI in .env.local.',
    };
  }

  const driver = neo4j.driver(uri, neo4j.auth.basic(user, password));
  const session = driver.session({ database });

  try {
    // Step 1: Clean existing graph database data
    console.log('Cleaning existing nodes and relationships...');
    await session.run('MATCH (n) DETACH DELETE n');

    // Step 2: Create Supplier nodes using parameterized UNWIND
    console.log('Seeding Supplier nodes...');
    await session.run(
      `UNWIND $batch AS row
       CREATE (s:Supplier {
         id: row.id,
         name: row.name,
         category: row.category,
         region: row.region,
         riskScore: toInteger(row.riskScore),
         tier: row.tier,
         status: row.status,
         contactEmail: row.contactEmail
       })`,
      { batch: SEED_NODES.suppliers }
    );

    // Step 3: Create Facility nodes
    console.log('Seeding Facility nodes...');
    await session.run(
      `UNWIND $batch AS row
       CREATE (f:Facility {
         id: row.id,
         name: row.name,
         location: row.location,
         capacityPercentage: toInteger(row.capacityPercentage),
         type: row.type,
         status: row.status
       })`,
      { batch: SEED_NODES.facilities }
    );

    // Step 4: Create Component nodes
    console.log('Seeding Component nodes...');
    await session.run(
      `UNWIND $batch AS row
       CREATE (c:Component {
         id: row.id,
         name: row.name,
         sku: row.sku,
         category: row.category,
         leadTimeDays: toInteger(row.leadTimeDays),
         unitCost: toFloat(row.unitCost),
         isSingleSource: toBoolean(row.isSingleSource)
       })`,
      { batch: SEED_NODES.components }
    );

    // Step 5: Create Product nodes
    console.log('Seeding Product nodes...');
    await session.run(
      `UNWIND $batch AS row
       CREATE (p:Product {
         id: row.id,
         name: row.name,
         sku: row.sku,
         category: row.category,
         retailPrice: toFloat(row.retailPrice),
         profitMargin: toFloat(row.profitMargin),
         monthlyTarget: toInteger(row.monthlyTarget),
         riskLevel: row.riskLevel
       })`,
      { batch: SEED_NODES.products }
    );

    // Step 6: Create Customer nodes
    console.log('Seeding Customer nodes...');
    await session.run(
      `UNWIND $batch AS row
       CREATE (c:Customer {
         id: row.id,
         name: row.name,
         segment: row.segment,
         priority: row.priority,
         contractValue: toInteger(row.contractValue)
       })`,
      { batch: SEED_NODES.customers }
    );

    // Step 7: Create Relationships dynamically using parameterized Cypher matching
    console.log('Seeding Typed Relationships...');
    let relCount = 0;

    for (const rel of SEED_RELATIONSHIPS) {
      const query = `
        MATCH (a {id: $fromId}), (b {id: $toId})
        CREATE (a)-[r:${rel.type}]->(b)
        SET r += $props
        RETURN count(r) as c
      `;
      await session.run(query, {
        fromId: rel.fromId,
        toId: rel.toId,
        props: rel.props || {},
      });
      relCount++;
    }

    const totalNodesCount = 
      SEED_NODES.suppliers.length +
      SEED_NODES.facilities.length +
      SEED_NODES.components.length +
      SEED_NODES.products.length +
      SEED_NODES.customers.length;

    console.log(`✅ CognoDB Seeding Complete! Created ${totalNodesCount} nodes and ${relCount} relationships.`);

    return {
      success: true,
      nodesCreated: totalNodesCount,
      relsCreated: relCount,
      message: `Successfully populated CognoDB database with ${totalNodesCount} nodes and ${relCount} relationships.`,
    };
  } catch (err: any) {
    console.error('❌ Seed Script Error:', err.message);
    throw err;
  } finally {
    await session.close();
    await driver.close();
  }
}

// Execute directly if run as CLI script via tsx
if (require.main === module) {
  runSeedGraphData()
    .then((res) => {
      console.log(res.message);
      process.exit(res.success ? 0 : 1);
    })
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}
