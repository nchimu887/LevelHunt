import { Hero } from "@/components/hero"
import { SearchBar } from "@/components/search-bar"
import { FeaturedListings } from "@/components/featured-listings"
import { HowItWorks } from "@/components/how-it-works"
import { Stats } from "@/components/stats"
import { getVerifiedProperties } from "@/lib/properties"

export default async function HomePage() {
  const res = await getVerifiedProperties()
  const properties = res?.data || []

  return (
    <div className="min-h-screen">
      <Hero />
      <SearchBar />
      <FeaturedListings initialProperties={properties.filter((p: any) => p.featured).slice(0, 3)} />
      <HowItWorks />
      <Stats />
    </div>
  )
}
