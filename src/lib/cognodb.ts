import neo4j, { Driver, Session, QueryResult, Record as Neo4jRecord } from 'neo4j-driver';

// Cache driver in globalScope to prevent exhausting connections during Next.js Hot Reloads
const globalForNeo4j = global as unknown as { cognoDBDriver?: Driver };

export interface CognoDBConfig {
  uri: string;
  user: string;
  password: string;
  database?: string;
}

/**
 * Reads CognoDB credentials strictly from environment variables
 */
export function getCognoDBConfig(): CognoDBConfig {
  const uri = process.env.COGNODB_URI || 'bolt+s://demo.databases.cognodb.cloud';
  const user = process.env.COGNODB_USER || 'cognodb';
  const password = process.env.COGNODB_PASSWORD || '';
  const database = process.env.COGNODB_DATABASE || 'neo4j';

  return { uri, user, password, database };
}

/**
 * Returns whether environment credentials are set and non-placeholder
 */
export function isConfiguredForLiveDB(): boolean {
  const config = getCognoDBConfig();
  return Boolean(
    config.uri && 
    config.password && 
    !config.uri.includes('demo.databases.cognodb.cloud') && 
    config.password !== 'demo_password_placeholder'
  );
}

/**
 * Returns a singleton neo4j Driver instance for CognoDB Cloud
 */
export function getCognoDBDriver(): Driver {
  if (globalForNeo4j.cognoDBDriver) {
    return globalForNeo4j.cognoDBDriver;
  }

  const config = getCognoDBConfig();

  // Create official Neo4j driver connected to CognoDB openCypher Bolt URI
  const driver = neo4j.driver(
    config.uri,
    neo4j.auth.basic(config.user, config.password),
    {
      maxConnectionPoolSize: 50,
      connectionTimeout: 10000, // 10 seconds
      logging: {
        level: process.env.NODE_ENV === 'development' ? 'warn' : 'error',
        logger: (level, message) => console.log(`[CognoDB Driver][${level}] ${message}`),
      },
    }
  );

  if (process.env.NODE_ENV !== 'production') {
    globalForNeo4j.cognoDBDriver = driver;
  }

  return driver;
}

/**
 * Helper to execute parameterized openCypher queries securely against CognoDB
 * Ensures no string concatenation is used for parameters.
 */
export async function runCypher<T = any>(
  cypher: string,
  params: Record<string, any> = {}
): Promise<{ records: T[]; summary: any }> {
  const driver = getCognoDBDriver();
  const config = getCognoDBConfig();
  const session: Session = driver.session({
    database: config.database,
    defaultAccessMode: neo4j.session.READ,
  });

  try {
    const result: QueryResult = await session.run(cypher, params);
    
    // Parse records into simple JS objects
    const records = result.records.map((record: Neo4jRecord) => {
      const obj: Record<string, any> = {};
      record.keys.forEach((key) => {
        const keyStr = String(key);
        const value = record.get(key);
        obj[keyStr] = formatNeo4jValue(value);
      });
      return obj as T;
    });

    return { records, summary: result.summary };
  } catch (error: any) {
    console.error('[CognoDB Error] Failed executing Cypher query:', error.message);
    throw new Error(`CognoDB Query Error: ${error.message}`);
  } finally {
    await session.close();
  }
}

/**
 * Executes a write query inside a write session transaction
 */
export async function runCypherWrite<T = any>(
  cypher: string,
  params: Record<string, any> = {}
): Promise<{ records: T[]; summary: any }> {
  const driver = getCognoDBDriver();
  const config = getCognoDBConfig();
  const session: Session = driver.session({
    database: config.database,
    defaultAccessMode: neo4j.session.WRITE,
  });

  try {
    const result: QueryResult = await session.run(cypher, params);
    const records = result.records.map((record: Neo4jRecord) => {
      const obj: Record<string, any> = {};
      record.keys.forEach((key) => {
        const keyStr = String(key);
        const value = record.get(key);
        obj[keyStr] = formatNeo4jValue(value);
      });
      return obj as T;
    });

    return { records, summary: result.summary };
  } catch (error: any) {
    console.error('[CognoDB Write Error]:', error.message);
    throw error;
  } finally {
    await session.close();
  }
}

/**
 * Tests connectivity to CognoDB Cloud instance
 */
export async function verifyCognoDBConnection(): Promise<{
  success: boolean;
  message: string;
  latencyMs?: number;
  uri: string;
}> {
  const config = getCognoDBConfig();
  if (!isConfiguredForLiveDB()) {
    return {
      success: false,
      message: 'CognoDB credentials not configured in .env.local (Running in fallback Demo Mode)',
      uri: config.uri,
    };
  }

  const startTime = Date.now();
  const driver = getCognoDBDriver();
  
  try {
    await driver.verifyConnectivity();
    const latencyMs = Date.now() - startTime;
    return {
      success: true,
      message: 'Successfully connected to CognoDB Cloud over Bolt protocol',
      latencyMs,
      uri: config.uri,
    };
  } catch (err: any) {
    return {
      success: false,
      message: `Failed to connect to CognoDB Cloud: ${err.message}`,
      uri: config.uri,
    };
  }
}

/**
 * Convert Neo4j integers, nodes, and relationships into clean JSON structures
 */
function formatNeo4jValue(val: any): any {
  if (val === null || val === undefined) return null;

  if (neo4j.isInt(val)) {
    return val.toNumber();
  }

  if (Array.isArray(val)) {
    return val.map(formatNeo4jValue);
  }

  // Handle Neo4j Node
  if (typeof val === 'object' && val.labels && val.properties) {
    return {
      id: val.properties.id || val.elementId || val.identity?.toString(),
      label: val.labels[0],
      ...formatObjectValues(val.properties),
    };
  }

  // Handle Neo4j Relationship
  if (typeof val === 'object' && val.type && val.properties) {
    return {
      id: val.properties.id || val.elementId || val.identity?.toString(),
      type: val.type,
      startNodeId: val.startNodeElementId || val.start?.toString(),
      endNodeId: val.endNodeElementId || val.end?.toString(),
      properties: formatObjectValues(val.properties),
    };
  }

  // Handle Neo4j Path
  if (typeof val === 'object' && val.start && val.end && val.segments) {
    return {
      start: formatNeo4jValue(val.start),
      end: formatNeo4jValue(val.end),
      segments: val.segments.map((seg: any) => ({
        start: formatNeo4jValue(seg.start),
        relationship: formatNeo4jValue(seg.relationship),
        end: formatNeo4jValue(seg.end),
      })),
      length: val.length,
    };
  }

  if (typeof val === 'object') {
    return formatObjectValues(val);
  }

  return val;
}

function formatObjectValues(obj: Record<string, any>): Record<string, any> {
  const result: Record<string, any> = {};
  for (const [key, value] of Object.entries(obj)) {
    result[key] = formatNeo4jValue(value);
  }
  return result;
}

/**
 * Safely closes the database connection pool on app shutdown
 */
export async function closeCognoDBDriver(): Promise<void> {
  if (globalForNeo4j.cognoDBDriver) {
    await globalForNeo4j.cognoDBDriver.close();
    globalForNeo4j.cognoDBDriver = undefined;
  }
}
