import { NextResponse } from 'next/server';
import { verifyCognoDBConnection, isConfiguredForLiveDB, getCognoDBConfig } from '@/lib/cognodb';

export async function GET() {
  try {
    const isLiveConfigured = isConfiguredForLiveDB();
    const config = getCognoDBConfig();

    if (!isLiveConfigured) {
      return NextResponse.json({
        status: 'demo',
        isLive: false,
        message: 'Running in Demo Mode (CognoDB credentials not set in .env.local)',
        uri: config.uri,
      });
    }

    const connTest = await verifyCognoDBConnection();

    if (connTest.success) {
      return NextResponse.json({
        status: 'healthy',
        isLive: true,
        message: connTest.message,
        latencyMs: connTest.latencyMs,
        uri: connTest.uri,
      });
    } else {
      return NextResponse.json({
        status: 'unreachable',
        isLive: true,
        message: connTest.message,
        uri: connTest.uri,
        fallbackActive: true,
      }, { status: 503 });
    }
  } catch (error: any) {
    return NextResponse.json({
      status: 'error',
      isLive: false,
      message: error.message || 'Internal health check error',
    }, { status: 500 });
  }
}
