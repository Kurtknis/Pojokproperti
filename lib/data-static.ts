/**
 * Static fallback data when database is not available.
 * Mirrors Prisma shape for Property, Agent, Agency, City, District.
 */

export const staticCities = [
  { id: 'c1', name: 'Tangerang Selatan', slug: 'tangerang-selatan' },
  { id: 'c2', name: 'Tangerang', slug: 'tangerang' },
  { id: 'c3', name: 'Jakarta Selatan', slug: 'jakarta-selatan' },
  { id: 'c4', name: 'Bali', slug: 'bali' },
];

export const staticDistricts = [
  { id: 'd1', name: 'BSD City', slug: 'bsd-city', cityId: 'c1' },
  { id: 'd2', name: 'Alam Sutera', slug: 'alam-sutera', cityId: 'c1' },
  { id: 'd3', name: 'Pondok Aren', slug: 'pondok-aren', cityId: 'c1' },
  { id: 'd4', name: 'Ciputat', slug: 'ciputat', cityId: 'c1' },
  { id: 'd5', name: 'Lippo Karawaci', slug: 'lippo-karawaci', cityId: 'c2' },
  { id: 'd6', name: 'Pondok Indah', slug: 'pondok-indah', cityId: 'c3' },
  { id: 'd7', name: 'Seminyak', slug: 'seminyak', cityId: 'c4' },
];

export const staticAgency = {
  id: 'ag1',
  name: 'Rumah Impian Tangerang Selatan',
  slug: 'rumah-impian-tangsel',
  description: 'Agen properti terpercaya di Tangerang Selatan.',
  logo: null,
  address: 'Tangerang Selatan',
  phone: null,
  email: null,
  website: null,
};

export const staticAgents = [
  {
    id: 'a1',
    name: 'Budi Santoso',
    slug: 'budi-santoso',
    role: 'Senior Property Consultant',
    bio: 'Spesialis properti residensial dan komersial di Tangerang Selatan. Lebih dari 10 tahun pengalaman.',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop',
    phone: '+62 812-3456-7890',
    email: 'budi@rumahimpian.co.id',
    whatsapp: '6281234567890',
    officeAddress: 'Tangerang Selatan',
    rating: 4.9,
    reviewCount: 42,
    agencyId: 'ag1',
    specialties: ['Residensial', 'Komersial', 'Investasi'],
  },
  {
    id: 'a2',
    name: 'Dewi Lestari',
    slug: 'dewi-lestari',
    role: 'Property Agent',
    bio: 'Fokus pada rumah pertama dan keluarga. Berkomitmen membantu Anda menemukan rumah impian.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop',
    phone: '+62 821-9876-5432',
    email: 'dewi@rumahimpian.co.id',
    whatsapp: '6282198765432',
    officeAddress: 'Tangerang Selatan',
    rating: 4.8,
    reviewCount: 28,
    agencyId: 'ag1',
    specialties: ['Rumah Keluarga', 'Cluster', 'Subsidi'],
  },
  {
    id: 'a3',
    name: 'Ahmad Rizki',
    slug: 'ahmad-rizki',
    role: 'Investment Consultant',
    bio: 'Ahli properti investasi dan developer relations. Membantu portofolio properti Anda berkembang.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
    phone: '+62 878-1112-3344',
    email: 'ahmad@rumahimpian.co.id',
    whatsapp: '6287811123344',
    officeAddress: 'Tangerang Selatan',
    rating: 4.9,
    reviewCount: 35,
    agencyId: 'ag1',
    specialties: ['Investasi', 'Developer', 'Pre-selling'],
  },
  {
    id: 'a4',
    name: 'Siti Nurhaliza',
    slug: 'siti-nurhaliza',
    role: 'Property Agent',
    bio: 'Dedikasi penuh untuk klien. Spesialis area BSD, Alam Sutera, dan sekitarnya.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop',
    phone: '+62 813-5566-7788',
    email: 'siti@rumahimpian.co.id',
    whatsapp: '6281355667788',
    officeAddress: 'Tangerang Selatan',
    rating: 4.7,
    reviewCount: 22,
    agencyId: 'ag1',
    specialties: ['BSD', 'Alam Sutera', 'Luxury'],
  },
];

const citySlugToId: Record<string, string> = {
  'tangerang-selatan': 'c1',
  'tangerang': 'c2',
  'bsd city': 'c1',
  'alam sutera': 'c1',
  'pondok aren': 'c1',
  'ciputat': 'c1',
  'lippo karawaci': 'c2',
};

const districtByLocation: Record<string, { id: string; slug: string }> = {
  'bsd city, tangerang selatan': { id: 'd1', slug: 'bsd-city' },
  'alam sutera, tangerang selatan': { id: 'd2', slug: 'alam-sutera' },
  'pondok aren, tangerang selatan': { id: 'd3', slug: 'pondok-aren' },
  'ciputat, tangerang selatan': { id: 'd4', slug: 'ciputat' },
  'lippo karawaci, tangerang': { id: 'd5', slug: 'lippo-karawaci' },
};

function toSlug(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .trim();
}

export const staticProperties = [
  {
    id: 'p1',
    title: 'Rumah Modern 2 Lantai di BSD',
    slug: 'rumah-modern-2-lantai-di-bsd',
    description: 'Rumah modern 2 lantai siap huni di kawasan BSD City.',
    listingType: 'buy',
    propertyType: 'rumah',
    status: 'active',
    price: 3500000000,
    priceDisplay: 'Rp 3.5 M',
    bedrooms: 4,
    bathrooms: 3,
    landSize: 180,
    buildingSize: 180,
    address: 'BSD City, Tangerang Selatan',
    latitude: -6.3022,
    longitude: 106.6528,
    featured: true,
    viewCount: 120,
    cityId: 'c1',
    districtId: 'd1',
    agentId: 'a1',
    images: [
      { url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop', alt: 'Rumah modern 2 lantai BSD', sortOrder: 0 },
    ],
  },
  {
    id: 'p2',
    title: 'Cluster Exclusive Alam Sutera',
    slug: 'cluster-exclusive-alam-sutera',
    description: 'Cluster eksklusif di Alam Sutera dengan fasilitas lengkap.',
    listingType: 'buy',
    propertyType: 'rumah',
    status: 'active',
    price: 2800000000,
    priceDisplay: 'Rp 2.8 M',
    bedrooms: 3,
    bathrooms: 2,
    landSize: 120,
    buildingSize: 120,
    address: 'Alam Sutera, Tangerang Selatan',
    latitude: -6.2412,
    longitude: 106.6482,
    featured: true,
    viewCount: 98,
    cityId: 'c1',
    districtId: 'd2',
    agentId: 'a2',
    images: [
      { url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop', alt: 'Cluster eksklusif Alam Sutera', sortOrder: 0 },
    ],
  },
  {
    id: 'p3',
    title: 'Apartemen View Kota di The Breeze',
    slug: 'apartemen-view-kota-di-the-breeze',
    description: 'Apartemen dengan view kota di kawasan The Breeze BSD.',
    listingType: 'buy',
    propertyType: 'apartemen',
    status: 'active',
    price: 1200000000,
    priceDisplay: 'Rp 1.2 M',
    bedrooms: 2,
    bathrooms: 2,
    landSize: null,
    buildingSize: 75,
    address: 'BSD City, Tangerang Selatan',
    latitude: -6.3022,
    longitude: 106.6528,
    featured: true,
    viewCount: 85,
    cityId: 'c1',
    districtId: 'd1',
    agentId: 'a4',
    images: [
      { url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop', alt: 'Apartemen view kota The Breeze BSD', sortOrder: 0 },
    ],
  },
  {
    id: 'p4',
    title: 'Rumah Minimalis Siap Huni',
    slug: 'rumah-minimalis-siap-huni',
    description: 'Rumah minimalis siap huni di Pondok Aren.',
    listingType: 'buy',
    propertyType: 'rumah',
    status: 'active',
    price: 1850000000,
    priceDisplay: 'Rp 1.85 M',
    bedrooms: 3,
    bathrooms: 2,
    landSize: 90,
    buildingSize: 90,
    address: 'Pondok Aren, Tangerang Selatan',
    latitude: -6.2654,
    longitude: 106.6832,
    featured: true,
    viewCount: 76,
    cityId: 'c1',
    districtId: 'd3',
    agentId: 'a2',
    images: [
      { url: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&h=600&fit=crop', alt: 'Rumah minimalis siap huni Pondok Aren', sortOrder: 0 },
    ],
  },
  {
    id: 'p5',
    title: 'Villa Modern di Lippo Karawaci',
    slug: 'villa-modern-di-lippo-karawaci',
    description: 'Villa modern dengan desain terkini di Lippo Karawaci.',
    listingType: 'buy',
    propertyType: 'villa',
    status: 'active',
    price: 5200000000,
    priceDisplay: 'Rp 5.2 M',
    bedrooms: 5,
    bathrooms: 4,
    landSize: 350,
    buildingSize: 280,
    address: 'Lippo Karawaci, Tangerang',
    latitude: -6.2272,
    longitude: 106.6092,
    featured: true,
    viewCount: 145,
    cityId: 'c2',
    districtId: 'd5',
    agentId: 'a3',
    images: [
      { url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop', alt: 'Villa modern Lippo Karawaci', sortOrder: 0 },
    ],
  },
  {
    id: 'p6',
    title: 'Ruko Strategis Jalan Utama',
    slug: 'ruko-strategis-jalan-utama',
    description: 'Ruko strategis di jalan utama Ciputat.',
    listingType: 'buy',
    propertyType: 'ruko',
    status: 'active',
    price: 4500000000,
    priceDisplay: 'Rp 4.5 M',
    bedrooms: 0,
    bathrooms: 2,
    landSize: 200,
    buildingSize: 200,
    address: 'Ciputat, Tangerang Selatan',
    latitude: -6.3102,
    longitude: 106.7182,
    featured: false,
    viewCount: 52,
    cityId: 'c1',
    districtId: 'd4',
    agentId: 'a1',
    images: [
      { url: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&h=600&fit=crop', alt: 'Ruko strategis jalan utama Ciputat', sortOrder: 0 },
    ],
  },
];

export function getStaticFeaturedProperties() {
  return staticProperties.filter((p) => p.featured);
}

export function getStaticLatestProperties(limit = 6) {
  return [...staticProperties].slice(0, limit);
}

export function getStaticPropertyById(id: string) {
  return staticProperties.find((p) => p.id === id);
}

export function getStaticPropertyBySlug(slug: string) {
  return staticProperties.find((p) => p.slug === slug);
}

export function getStaticAgents() {
  return staticAgents;
}

export function getStaticAgentBySlug(slug: string) {
  return staticAgents.find((a) => a.slug === slug);
}

export function getStaticPopularLocations() {
  return staticDistricts.slice(0, 6).map((d) => {
    const city = staticCities.find((c) => c.id === d.cityId);
    return { ...d, cityName: city?.name ?? '', citySlug: city?.slug ?? '' };
  });
}

/** Map static properties to card shape with city, district, agent */
export function getStaticPropertiesForCards() {
  return staticProperties.map((p) => {
    const city = staticCities.find((c) => c.id === p.cityId);
    const district = staticDistricts.find((d) => d.id === p.districtId);
    const agent = staticAgents.find((a) => a.id === p.agentId);
    return {
      ...p,
      city: city ? { slug: city.slug } : null,
      district: district ? { slug: district.slug } : null,
      agent: agent ? { name: agent.name, image: agent.image } : null,
    };
  });
}

export type FilterParams = {
  location?: string;
  district?: string;
  type?: string;
  listingType?: string;
  minPrice?: string;
  maxPrice?: string;
  bedrooms?: string;
  bathrooms?: string;
  minLandSize?: string;
  page?: number;
  limit?: number;
};

export function getStaticPropertiesFiltered(params: FilterParams) {
  let list = getStaticPropertiesForCards().filter((p) => p.status === 'active');
  if (params.location) {
    const loc = params.location.toLowerCase();
    list = list.filter(
      (p) =>
        p.address?.toLowerCase().includes(loc) ||
        staticDistricts.find((d) => d.id === p.districtId)?.name.toLowerCase().includes(loc) ||
        staticCities.find((c) => c.id === p.cityId)?.name.toLowerCase().includes(loc)
    );
  }
  if (params.district) {
    const dist = params.district.toLowerCase();
    list = list.filter(
      (p) =>
        staticDistricts.find((d) => d.id === p.districtId)?.name.toLowerCase().includes(dist) ||
        staticDistricts.find((d) => d.id === p.districtId)?.slug === dist
    );
  }
  if (params.type) {
    list = list.filter((p) => p.propertyType.toLowerCase() === params.type!.toLowerCase());
  }
  if (params.listingType) {
    list = list.filter((p) => p.listingType === params.listingType);
  }
  if (params.minPrice) {
    const min = parseInt(params.minPrice, 10);
    if (!isNaN(min)) list = list.filter((p) => p.price >= min);
  }
  if (params.maxPrice) {
    const max = parseInt(params.maxPrice, 10);
    if (!isNaN(max)) list = list.filter((p) => p.price <= max);
  }
  if (params.bedrooms) {
    const beds = parseInt(params.bedrooms, 10);
    if (!isNaN(beds)) list = list.filter((p) => p.bedrooms >= beds);
  }
  if (params.bathrooms) {
    const baths = parseInt(params.bathrooms, 10);
    if (!isNaN(baths)) list = list.filter((p) => p.bathrooms >= baths);
  }
  if (params.minLandSize) {
    const size = parseInt(params.minLandSize, 10);
    if (!isNaN(size))
      list = list.filter((p) => (p.landSize ?? p.buildingSize ?? 0) >= size);
  }
  const limit = params.limit ?? 12;
  const page = params.page ?? 1;
  const total = list.length;
  const start = (page - 1) * limit;
  const items = list.slice(start, start + limit);
  return { items, total, page, totalPages: Math.ceil(total / limit) };
}
