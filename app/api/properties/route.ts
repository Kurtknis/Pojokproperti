export const dynamic = 'force-static';

import { NextRequest, NextResponse } from 'next/server';
import { getStaticPropertiesFiltered } from '@/lib/data-static';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const location = searchParams.get('location') ?? undefined;
  const district = searchParams.get('district') ?? undefined;
  const type = searchParams.get('type') ?? undefined;
  const listingType = searchParams.get('listingType') ?? undefined;
  const minPrice = searchParams.get('minPrice') ?? undefined;
  const maxPrice = searchParams.get('maxPrice') ?? undefined;
  const bedrooms = searchParams.get('bedrooms') ?? undefined;
  const bathrooms = searchParams.get('bathrooms') ?? undefined;
  const minLandSize = searchParams.get('minLandSize') ?? undefined;
  const page = Math.max(1, parseInt(searchParams.get('page') ?? '1', 10));
  const limit = Math.min(50, Math.max(1, parseInt(searchParams.get('limit') ?? '12', 10)));

  const result = getStaticPropertiesFiltered({
    location,
    district,
    type,
    listingType,
    minPrice,
    maxPrice,
    bedrooms,
    bathrooms,
    minLandSize,
    page,
    limit,
  });

  return NextResponse.json(result);
}
