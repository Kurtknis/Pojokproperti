export const dynamic = 'force-static';

import { NextResponse } from 'next/server';
import { getStaticAgents } from '@/lib/data-static';

export async function GET() {
  const agents = getStaticAgents();
  return NextResponse.json(agents);
}
