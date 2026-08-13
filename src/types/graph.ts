export type NodeLabel = 'Supplier' | 'Facility' | 'Component' | 'Product' | 'Customer';

export type RelationshipType = 
  | 'SUPPLIES' 
  | 'PART_OF' 
  | 'USED_IN' 
  | 'MANUFACTURED_AT' 
  | 'ORDERED_BY' 
  | 'LOCATED_AT';

export interface BaseNode {
  id: string;
  label: NodeLabel;
  name: string;
  [key: string]: any;
}

export interface SupplierNode extends BaseNode {
  label: 'Supplier';
  category: string;
  region: string;
  riskScore: number; // 0 - 100
  tier: 'Tier-1' | 'Tier-2' | 'Tier-3';
  status: 'Operational' | 'Warning' | 'Disrupted';
  contactEmail: string;
}

export interface FacilityNode extends BaseNode {
  label: 'Facility';
  location: string;
  capacityPercentage: number;
  type: 'Assembly Plant' | 'Foundry' | 'Warehouse' | 'Distribution Center';
  status: 'Active' | 'Maintenance' | 'High Risk';
}

export interface ComponentNode extends BaseNode {
  label: 'Component';
  sku: string;
  category: 'Semiconductor' | 'Display' | 'Battery' | 'PCB' | 'Sensor' | 'Chassis';
  leadTimeDays: number;
  unitCost: number;
  isSingleSource: boolean;
}

export interface ProductNode extends BaseNode {
  label: 'Product';
  sku: string;
  category: string;
  retailPrice: number;
  profitMargin: number;
  monthlyTarget: number;
  riskLevel: 'Low' | 'Medium' | 'High' | 'Critical';
}

export interface CustomerNode extends BaseNode {
  label: 'Customer';
  segment: 'Enterprise' | 'Aerospace' | 'Automotive' | 'Consumer Tech';
  priority: 'Tier 1 Strategic' | 'Standard';
  contractValue: number;
}

export type GraphNode = 
  | SupplierNode 
  | FacilityNode 
  | ComponentNode 
  | ProductNode 
  | CustomerNode;

export interface GraphRelationship {
  id: string;
  sourceId: string;
  targetId: string;
  type: RelationshipType;
  properties?: Record<string, any>;
}

export interface GraphPathStep {
  fromNode: BaseNode;
  relationship: GraphRelationship;
  toNode: BaseNode;
}

export interface MultiHopTraversalResult {
  startNode: BaseNode;
  paths: {
    nodes: BaseNode[];
    relationships: GraphRelationship[];
    hops: number;
  }[];
  impactedProductsCount: number;
  totalAtRiskRevenue: number;
  criticalityScore: number;
}

export interface GraphStats {
  totalNodes: number;
  totalRelationships: number;
  nodesByLabel: Record<string, number>;
  highRiskSuppliersCount: number;
  impactedProductsCount: number;
  totalContractValueAtRisk: number;
  isLiveConnection: boolean;
  dbUri: string;
}
