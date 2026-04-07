export const dynamic = 'force-static';

import { NextRequest, NextResponse } from 'next/server';
import { getStaticPropertiesForCards, staticAgents, staticCities, staticDistricts } from '@/lib/data-static';

export async function GET(request: NextRequest) {
  const q = (request.nextUrl.searchParams.get('q') ?? '').trim().toLowerCase();
  if (q.length < 2) {
    return NextResponse.json({ properties: [], agents: [], locations: [] });
  }

  const properties = getStaticPropertiesForCards().filter(
    (p) =>
      p.status === 'active' &&
      (p.title.toLowerCase().includes(q) ||
        p.address?.toLowerCase().includes(q) ||
        staticCities.find((c) => c.id === p.cityId)?.name.toLowerCase().includes(q) ||
        staticDistricts.find((d) => d.id === p.districtId)?.name.toLowerCase().includes(q))
  );

  const agents = staticAgents.filter(
    (a) =>
      a.name.toLowerCase().includes(q) ||
      a.specialties?.some((s) => s.toLowerCase().includes(q))
  );

  const cityMatches = staticCities.filter((c) => c.name.toLowerCase().includes(q));
  const districtMatches = staticDistricts.filter((d) => d.name.toLowerCase().includes(q)).map((d) => {
    const city = staticCities.find((c) => c.id === d.cityId);
    return { name: d.name, slug: d.slug, citySlug: city?.slug ?? '' };
  });
  const locations = [
    ...cityMatches.map((c) => ({ name: c.name, slug: c.slug, citySlug: c.slug })),
    ...districtMatches,
  ].slice(0, 6);

  return NextResponse.json({
    properties: properties.slice(0, 5),
    agents: agents.slice(0, 5),
    locations,
  });
}
