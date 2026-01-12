"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, BedDouble, CheckCircle2, Heart } from "lucide-react"
import { useEffect } from "react"
import { formatPrice, formatDistance, getPropertyTypeLabel } from "@/lib/utils/format"
import Image from "next/image"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useState } from "react"

export function PropertyGrid() {
  const searchParams = useSearchParams()
  const [favorites, setFavorites] = useState<string[]>([])
  const [allProperties, setAllProperties] = useState<any[]>([])

  // Filter properties based on search params
  useEffect(() => {
    let mounted = true
    fetch('/api/properties')
      .then((r) => r.json())
      .then((json) => {
        if (!mounted) return
        setAllProperties(json?.properties || [])
      })
      .catch(() => {})
    return () => {
      mounted = false
    }
  }, [searchParams.toString()])

  const filteredProperties = allProperties.filter((property) => {
    const query = searchParams.get("q")?.toLowerCase()
    const types = searchParams.get("types")?.split(",") || []
    const amenities = searchParams.get("amenities")?.split(",") || []
    const minPrice = Number(searchParams.get("minPrice")) || 0
    const maxPrice = Number(searchParams.get("maxPrice")) || 5000
    const maxDistance = Number(searchParams.get("maxDistance")) || 5
    const verified = searchParams.get("verified") === "true"

    // Text search
    if (query) {
      const matchesQuery =
        property.title.toLowerCase().includes(query) ||
        property.description.toLowerCase().includes(query) ||
        property.address.toLowerCase().includes(query)
      if (!matchesQuery) return false
    }

    // Property type filter
    if (types.length > 0 && !types.includes(property.propertyType)) {
      return false
    }

    // Amenities filter
    if (amenities.length > 0) {
      const hasAllAmenities = amenities.every((amenity) => property.amenities.includes(amenity))
      if (!hasAllAmenities) return false
    }

    // Price filter
    if (property.price < minPrice || property.price > maxPrice) {
      return false
    }

    // Distance filter
    if (property.distanceFromCampus > maxDistance) {
      return false
    }

    // Verified filter
    if (verified && property.verificationStatus !== "verified") {
      return false
    }

    return true
  })

  const toggleFavorite = (propertyId: string) => {
    setFavorites((prev) => (prev.includes(propertyId) ? prev.filter((id) => id !== propertyId) : [...prev, propertyId]))
  }

  const handleWhatsAppChat = (propertyTitle: string) => {
    const phoneNumber = "+260970000000" // Placeholder phone number
    const message = encodeURIComponent(`Hi, I'm interested in ${propertyTitle}`)
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank")
  }

  if (filteredProperties.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground text-lg">No properties found matching your criteria.</p>
        <p className="text-sm text-muted-foreground mt-2">Try adjusting your filters.</p>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <p className="text-muted-foreground">
          {filteredProperties.length} {filteredProperties.length === 1 ? "property" : "properties"} found
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProperties.map((property) => (
          <Card key={property.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative h-48">
              <Image
                src={property.images[0] || "/placeholder.svg"}
                alt={property.title}
                fill
                className="object-cover"
              />
              <div className="absolute top-2 right-2 flex gap-2">
                {property.verificationStatus === "verified" && (
                  <Badge className="bg-[#159895] text-white">
                    <CheckCircle2 className="h-3 w-3 mr-1" />
                    Verified
                  </Badge>
                )}
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-2 left-2 bg-white/90 hover:bg-white"
                onClick={() => toggleFavorite(property.id)}
              >
                <Heart className={`h-5 w-5 ${favorites.includes(property.id) ? "fill-red-500 text-red-500" : ""}`} />
              </Button>
            </div>

            <div className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="outline">{getPropertyTypeLabel(property.propertyType)}</Badge>
              </div>

              <h3 className="font-semibold text-lg mb-2 text-balance">{property.title}</h3>

              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                <MapPin className="h-4 w-4 flex-shrink-0" />
                <span className="line-clamp-1">{formatDistance(property.distanceFromCampus)}</span>
              </div>

              <div className="flex flex-wrap gap-1 mb-4">
                {property.amenities.slice(0, 3).map((amenity) => (
                  <Badge key={amenity} variant="secondary" className="text-xs">
                    {amenity}
                  </Badge>
                ))}
                {property.amenities.length > 3 && (
                  <Badge variant="secondary" className="text-xs">
                    +{property.amenities.length - 3}
                  </Badge>
                )}
              </div>

              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-2xl font-bold text-[#1a5f7a]">{formatPrice(property.price)}</p>
                  <p className="text-xs text-muted-foreground">per month</p>
                </div>
                <div className="flex items-center gap-1 text-sm">
                  <BedDouble className="h-4 w-4 text-muted-foreground" />
                  <span>{property.availableRooms} available</span>
                </div>
              </div>

              <Button
                onClick={() => handleWhatsAppChat(property.title)}
                className="w-full mb-2 bg-[#25D366] hover:bg-[#20BA5A] text-white"
              >
                <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                Chat Landlord
              </Button>

              <Button asChild className="w-full bg-[#1a5f7a] hover:bg-[#159895]">
                <Link href={`/property/${property.id}`}>View Details</Link>
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
