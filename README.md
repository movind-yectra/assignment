# NexusSupply - CognoDB Graph Database Explorer

> **Wexa AI Take-Home Assignment Submission**  
> **Built with**: Next.js App Router (TypeScript), Tailwind CSS, `neo4j-driver`, openCypher, and CognoDB Cloud.

---

## 📌 Executive Summary & Use Case

**NexusSupply** is an interactive graph database application designed to model, query, and visualize global supply chain dependencies and multi-hop risk cascades.

In high-tech industries (semiconductors, aerospace, automotive, electronics), supply chain networks are deeply interconnected multi-tiered graphs. A single disruption at a **Tier-3 raw material supplier** (e.g. photolithography optics) cascades downstream through **Tier-1 semiconductor fabs**, **sub-assembly components**, **manufacturing facilities**, **finished products**, and **enterprise customer delivery contracts**.

This application enables supply chain engineers and risk analysts to trace multi-hop blast radii, discover alternative component sourcing paths, and identify single points of failure in milliseconds.

---

## ❓ Why a Graph Database? (Graph vs. Relational Schema)

| Dimension | Relational Database (PostgreSQL / MySQL) | Graph Database (CognoDB openCypher) |
| :--- | :--- | :--- |
| **Multi-Hop Traversal (2–4 Hops)** | Requires complex `WITH RECURSIVE` Common Table Expressions (CTEs) or multiple expensive `JOIN` tables (`Suppliers JOIN Components JOIN Products JOIN Customers`). | Natural Cypher path matching: `MATCH (s:Supplier)-[*1..3]->(c:Customer)`. |
| **Performance Scaling** | Query latency grows exponentially ($O(N^k)$) as depth ($k$) and table size ($N$) increase due to index lookups on joins. | Constant-time index-free adjacency ($O(k)$); graph pointers follow physical memory edges directly. |
| **Variable Depth Queries** | Must pre-define fixed join depth in SQL schema or write cumbersome recursive queries. | Native variable-length relationship matching: `[*1..3]`. |
| **Alternative Path Finding** | Requires multi-level subqueries and complex grouping. | Clean graph pattern matching: `MATCH (s1)-[:SUPPLIES]->(c)<-[:SUPPLIES]-(s2) WHERE s1 <> s2`. |
| **Schema Flexibility** | Rigid columns and migration overhead when adding new entity relationships. | Flexible labeled nodes and typed relationship properties. |

### The Core Advantage for Supply Chains
In a relational database, asking **"If ASML Photolithography experiences a 30-day shutdown, which end products and enterprise contracts across all supply chain tiers are impacted?"** requires joining 5+ tables through recursive CTEs that become slow and difficult to maintain. In **CognoDB openCypher**, this is expressed in **a single parameterized line**:

```cypher
MATCH (s:Supplier {id: $supplierId})-[r:SUPPLIES|PART_OF|USED_IN|ORDERED_BY*1..3]->(c:Customer)
RETURN s, r, c;
```

---

## 📐 Graph Data Model

### Node Labels & Properties

- **`:Supplier`**: `id`, `name`, `category`, `region`, `riskScore` (0–100), `tier` (Tier-1/2/3), `status`, `contactEmail`
- **`:Facility`**: `id`, `name`, `location`, `capacityPercentage`, `type`, `status`
- **`:Component`**: `id`, `name`, `sku`, `category`, `leadTimeDays`, `unitCost`, `isSingleSource`
- **`:Product`**: `id`, `name`, `sku`, `category`, `retailPrice`, `profitMargin`, `monthlyTarget`, `riskLevel`
- **`:Customer`**: `id`, `name`, `segment`, `priority`, `contractValue`

### Relationship Types & Properties

- `(:Supplier)-[:SUPPLIES { leadTimeDays, reliabilityScore }]->(:Component)`
- `(:Component)-[:PART_OF { dependencyType }]->(:Component)`
- `(:Component)-[:USED_IN { quantityPerUnit }]->(:Product)`
- `(:Facility)-[:MANUFACTURES { shiftCount }]->(:Product)`
- `(:Product)-[:ORDERED_BY { orderQuantity, value }]->(:Customer)`

### Data Model Diagram (Mermaid)

```mermaid
graph LR
    Supplier[":Supplier<br/>(ASML, TSMC, Samsung)"] -- ":SUPPLIES" --> Component[":Component<br/>(NPU, HBM3e, Lens Matrix)"]
    Component -- ":PART_OF" --> Component
    Component -- ":USED_IN" --> Product[":Product<br/>(Nexus Server, AeroSat)"]
    Facility[":Facility<br/>(Hsinchu Fab, Austin Site)"] -- ":MANUFACTURES" --> Product
    Product -- ":ORDERED_BY" --> Customer[":Customer<br/>(AWS, Lockheed, Tesla)"]
```

---

## ⚡ Main Cypher Queries Explained

All database queries use **official Neo4j driver parameters** (`driver.session().run(query, params)`). No string concatenation is used.

### 1. 2 to 3-Hop Downstream Disruption Blast Radius Traversal
```cypher
MATCH (start:Supplier {id: $startId})
MATCH path = (start)-[r:SUPPLIES|PART_OF|USED_IN|ORDERED_BY*1..3]->(target)
RETURN 
  start as startNode,
  target as endNode,
  length(path) as hops,
  nodes(path) as pathNodes,
  relationships(path) as pathRelationships
LIMIT 50;
```

### 2. Alternative Supplier Discovery (Graph Pattern Matching)
```cypher
MATCH (s1:Supplier {id: $startId})-[:SUPPLIES]->(c:Component)<-[:SUPPLIES]-(s2:Supplier)
WHERE s1 <> s2
RETURN c as component, s1 as currentSupplier, s2 as alternativeSupplier;
```

### 3. Supply Chain Single Point of Failure (Degree Centrality Rank)
```cypher
MATCH (s:Supplier)-[:SUPPLIES|PART_OF|USED_IN*1..3]->(p:Product)
RETURN 
  s.id as supplierId, 
  s.name as supplierName, 
  s.riskScore as riskScore, 
  count(DISTINCT p) as dependentProductsCount
ORDER BY dependentProductsCount DESC, s.riskScore DESC
LIMIT 10;
```

---

## 🚀 Step-by-Step Setup & Run Instructions

### 1. Prerequisites
- Node.js v18+ and npm
- A free **CognoDB Cloud** account at [console.cognodb.com](https://console.cognodb.com)

### 2. Set Up CognoDB Cloud Instance
1. Go to [https://console.cognodb.com/signup](https://console.cognodb.com/signup) and create a free account.
2. Provision a free (`c0`) database instance.
3. Copy your connection details:
   - **URI**: `bolt+s://<instance-id>.databases.cognodb.cloud`
   - **User**: `cognodb`
   - **Password**: `<your-generated-password>`

### 3. Configure Environment Variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```
Update `.env.local` with your CognoDB credentials:
```env
COGNODB_URI=bolt+s://<instance-id>.databases.cognodb.cloud
COGNODB_USER=cognodb
COGNODB_PASSWORD=your_saved_cognodb_password
COGNODB_DATABASE=neo4j
```

### 4. Install Dependencies & Seed Database
```bash
npm install
npm run seed
```
*(Alternatively, you can click the **"Seed Database"** button directly in the web UI dashboard!)*

### 5. Launch Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 💻 Tech Stack Architecture

- **Frontend & App Framework**: Next.js 14+ (App Router), TypeScript, Tailwind CSS v4, Lucide Icons
- **Database Driver**: `neo4j-driver` over Bolt protocol (`bolt+s://`)
- **Database**: CognoDB Cloud (managed openCypher graph database)
- **Seeding & Scripts**: `scripts/seed.ts` via `tsx`
