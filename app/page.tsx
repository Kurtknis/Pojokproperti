import { HomePageClient } from '@/components/HomePageClient';
import {
  getStaticAgents,
  getStaticPopularLocations,
  getStaticPropertiesForCards,
} from '@/lib/data-static';

export default function HomePage() {
  const propertiesForCards = getStaticPropertiesForCards();
  const featuredForCards = propertiesForCards.filter((p) => p.featured);
  const latestForCards = propertiesForCards.slice(0, 6);
  const agents = getStaticAgents();
  const locations = getStaticPopularLocations();

  return (
    <HomePageClient
      featuredForCards={featuredForCards}
      latestForCards={latestForCards}
      agents={agents}
      locations={locations}
    />
  );
}
