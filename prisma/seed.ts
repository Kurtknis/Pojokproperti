/**
 * Seed script for PostgreSQL. Run: npx tsx prisma/seed.ts
 * Requires: DATABASE_URL in .env and `prisma db push` or `prisma migrate` already run.
 */
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const country = await prisma.country.upsert({
    where: { code: 'ID' },
    update: {},
    create: { name: 'Indonesia', code: 'ID' },
  });

  const cities = [
    { name: 'Tangerang Selatan', slug: 'tangerang-selatan' },
    { name: 'Tangerang', slug: 'tangerang' },
    { name: 'Jakarta Selatan', slug: 'jakarta-selatan' },
    { name: 'Bali', slug: 'bali' },
  ];

  const createdCities: { id: string; slug: string }[] = [];
  for (const c of cities) {
    const city = await prisma.city.upsert({
      where: { slug: c.slug },
      update: {},
      create: { name: c.name, slug: c.slug, countryId: country.id },
    });
    createdCities.push({ id: city.id, slug: city.slug });
  }

  const tangselId = createdCities.find((c) => c.slug === 'tangerang-selatan')!.id;
  const tangerangId = createdCities.find((c) => c.slug === 'tangerang')!.id;

  const districts = [
    { name: 'BSD City', slug: 'bsd-city', cityId: tangselId },
    { name: 'Alam Sutera', slug: 'alam-sutera', cityId: tangselId },
    { name: 'Pondok Aren', slug: 'pondok-aren', cityId: tangselId },
    { name: 'Ciputat', slug: 'ciputat', cityId: tangselId },
    { name: 'Lippo Karawaci', slug: 'lippo-karawaci', cityId: tangerangId },
  ];

  for (const d of districts) {
    await prisma.district.upsert({
      where: { cityId_slug: { cityId: d.cityId, slug: d.slug } },
      update: {},
      create: d,
    });
  }

  const agency = await prisma.agency.upsert({
    where: { slug: 'rumah-impian-tangsel' },
    update: {},
    create: {
      name: 'Rumah Impian Tangerang Selatan',
      slug: 'rumah-impian-tangsel',
      description: 'Agen properti terpercaya di Tangerang Selatan.',
    },
  });

  const agentsData = [
    { name: 'Budi Santoso', slug: 'budi-santoso', role: 'Senior Property Consultant', bio: 'Spesialis properti residensial dan komersial.', phone: '+62 812-3456-7890', email: 'budi@rumahimpian.co.id', whatsapp: '6281234567890', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop', rating: 4.9, reviewCount: 42, specialties: ['Residensial', 'Komersial', 'Investasi'] },
    { name: 'Dewi Lestari', slug: 'dewi-lestari', role: 'Property Agent', bio: 'Fokus pada rumah pertama dan keluarga.', phone: '+62 821-9876-5432', email: 'dewi@rumahimpian.co.id', whatsapp: '6282198765432', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop', rating: 4.8, reviewCount: 28, specialties: ['Rumah Keluarga', 'Cluster', 'Subsidi'] },
  ];

  const createdAgents: { id: string }[] = [];
  for (const a of agentsData) {
    const agent = await prisma.agent.upsert({
      where: { slug: a.slug },
      update: {},
      create: { ...a, agencyId: agency.id },
    });
    createdAgents.push({ id: agent.id });
  }

  const bsdCity = await prisma.city.findUnique({ where: { slug: 'tangerang-selatan' } });
  const bsdDistrict = await prisma.district.findFirst({ where: { slug: 'bsd-city', cityId: bsdCity!.id } });
  if (bsdCity && bsdDistrict && createdAgents[0]) {
    await prisma.property.upsert({
      where: { slug: 'rumah-modern-2-lantai-di-bsd' },
      update: {},
      create: {
        title: 'Rumah Modern 2 Lantai di BSD',
        slug: 'rumah-modern-2-lantai-di-bsd',
        description: 'Rumah modern 2 lantai siap huni di kawasan BSD City.',
        listingType: 'buy',
        propertyType: 'rumah',
        status: 'active',
        price: 3_500_000_000,
        priceDisplay: 'Rp 3.5 M',
        bedrooms: 4,
        bathrooms: 3,
        landSize: 180,
        buildingSize: 180,
        address: 'BSD City, Tangerang Selatan',
        latitude: -6.3022,
        longitude: 106.6528,
        featured: true,
        cityId: bsdCity.id,
        districtId: bsdDistrict.id,
        agentId: createdAgents[0].id,
      },
    });
  }

  console.log('Seed completed.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
