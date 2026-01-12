import { notFound } from "next/navigation"
import { fetchReviewsByProperty, fetchUserById } from "@/lib/supabase-server"
import { getPropertyById } from "@/lib/properties"
import { PropertyGallery } from "@/components/property-gallery"
import { PropertyDetails } from "@/components/property-details"
import { PropertyActions } from "@/components/property-actions"
import { PropertyReviews } from "@/components/property-reviews"
import { LandlordInfo } from "@/components/landlord-info"

export default async function PropertyPage({ params }: { params: { id: string } }) {
  const res = await getPropertyById(params.id)
  const property = res?.data

  if (!property) {
    notFound()
  }

  const landlordRes = await fetchUserById(property.landlordId)
  const landlord = landlordRes?.data

  const reviewsRes = await fetchReviewsByProperty(property.id)
  const reviews = reviewsRes?.data || []

  return (
    <div className="min-h-screen bg-background">
      <PropertyGallery images={property.images || []} title={property.title || ''} />

      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
          <div className="space-y-8">
            <PropertyDetails property={property} />
            <PropertyReviews reviews={reviews} propertyId={property.id} />
          </div>

          <aside className="space-y-6">
            <PropertyActions property={property} />
            {landlord && <LandlordInfo landlord={landlord} />}
          </aside>
        </div>
      </div>
    </div>
  )
}
