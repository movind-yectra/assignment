import { NextResponse } from 'next/server';
import { runSeedGraphData } from '../../../../../scripts/seed';
import { isConfiguredForLiveDB } from '@/lib/cognodb';

export async function POST() {
  try {
    if (!isConfiguredForLiveDB()) {
      return NextResponse.json(
        {
          success: false,
          message: 'Cannot seed database: CognoDB credentials (COGNODB_PASSWORD) are not set in .env.local',
        },
        { status: 400 }
      );
    }

    const result = await runSeedGraphData();
    return NextResponse.json(result);
  } catch (error: any) {
    console.error('[Seed API Error]:', error);
    return NextResponse.json(
      {
        success: false,
        message: `Failed to seed CognoDB database: ${error.message}`,
      },
      { status: 500 }
    );
  }
}
