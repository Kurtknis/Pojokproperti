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
    name: 'Pak Radika',
    slug: 'pak-radika',
    role: 'Senior Property Consultant',
    bio: 'Spesialis properti residensial dan komersial di Tangerang Selatan. Berpengalaman dan terpercaya.',
    image: null,
    phone: '+62 812-2016-0471',
    email: null,
    whatsapp: '6281220160471',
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
    title: 'Apartement Paddington Heights Alam Sutera',
    slug: 'apartement-paddington-heights-alam-sutera',
    description: 'Apartement Paddington Heights Alam Sutera. 2+1 bedroom, fully furnished, free parking. Tersedia untuk sewa tahunan maupun jual.',
    listingType: 'rent',
    propertyType: 'apartemen',
    status: 'active',
    price: 110000000,
    priceDisplay: '110 Jt/thn / 2 M (nego)',
    bedrooms: 3,
    bathrooms: 2,
    landSize: null,
    buildingSize: null,
    address: 'Alam Sutera, Tangerang Selatan',
    latitude: -6.2412,
    longitude: 106.6482,
    featured: true,
    viewCount: 210,
    cityId: 'c1',
    districtId: 'd2',
    agentId: 'a1',
    images: [
      { url: '/property_card/ApartementPaddingtonHeightsAlamSutera1.jpeg', alt: 'Apartement Paddington Heights Alam Sutera - Living Room', sortOrder: 0 },
      { url: '/property_card/ApartementPaddingtonHeightsAlamSutera2.jpeg', alt: 'Apartement Paddington Heights Alam Sutera - Interior', sortOrder: 1 },
      { url: '/property_card/ApartementPaddingtonHeightsAlamSutera3.jpeg', alt: 'Apartement Paddington Heights Alam Sutera - Bedroom', sortOrder: 2 },
      { url: '/property_card/ApartementPaddingtonHeightsAlamSutera4.jpeg', alt: 'Apartement Paddington Heights Alam Sutera - Kitchen', sortOrder: 3 },
      { url: '/property_card/ApartementPaddingtonHeightsAlamSutera5.jpeg', alt: 'Apartement Paddington Heights Alam Sutera - Bathroom', sortOrder: 4 },
      { url: '/property_card/ApartementPaddingtonHeightsAlamSutera6.jpeg', alt: 'Apartement Paddington Heights Alam Sutera - View', sortOrder: 5 },
      { url: '/property_card/ApartementPaddingtonHeightsAlamSutera7.jpeg', alt: 'Apartement Paddington Heights Alam Sutera - Exterior', sortOrder: 6 },
      { url: '/property_card/ApartementPaddingtonHeightsAlamSutera8.jpeg', alt: 'Apartement Paddington Heights Alam Sutera - Facilities', sortOrder: 7 },
    ],
  },
  {
    id: 'p2',
    title: 'Tanah SHM Jl. Insulinde Parompong',
    slug: 'tanah-shm-jl-insulinde-parompong',
    description: 'Tanah SHM di Jl Insulinde Parompong. Luas tanah 2.2 ha, sertifikat hak milik. Cocok untuk villa atau agrobisnis.',
    listingType: 'buy',
    propertyType: 'tanah',
    status: 'active',
    price: 37400000000,
    priceDisplay: 'Rp 1.7 Jt/m² (Total ± 37.4 M)',
    bedrooms: 0,
    bathrooms: 0,
    landSize: 22000,
    buildingSize: null,
    address: 'Jl. Insulinde, Parompong',
    latitude: -6.8,
    longitude: 107.58,
    featured: true,
    viewCount: 95,
    cityId: 'c1',
    districtId: 'd1',
    agentId: 'a1',
    video: '/property_card/tanah.mp4',
    images: [],
  },
  {
    id: 'p3',
    title: 'Rumah Kota Baru Parahyangan',
    slug: 'rumah-kota-baru-parahyangan',
    description: 'Rumah di Kota Baru Parahyangan. Luas tanah 720 m², luas bangunan 500 m², sertifikat hak milik. 4 bedroom, 4 bathroom, full furnished, unblocked view.',
    listingType: 'buy',
    propertyType: 'rumah',
    status: 'active',
    price: 15000000000,
    priceDisplay: 'Rp 15 M (nego)',
    bedrooms: 4,
    bathrooms: 4,
    landSize: 720,
    buildingSize: 500,
    address: 'Kota Baru Parahyangan',
    latitude: -6.85,
    longitude: 107.52,
    featured: true,
    viewCount: 78,
    cityId: 'c1',
    districtId: 'd1',
    agentId: 'a1',
    video: '/property_card/rumah.mp4',
    images: [],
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
