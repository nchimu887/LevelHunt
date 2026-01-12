"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, BedDouble, Heart, CheckCircle2 } from "lucide-react"
import { formatPrice, formatDistance, getPropertyTypeLabel } from "@/lib/utils/format"
import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"

export default function FavoritesPage() {
  // Mock favorites - in real app, this would come from user data
  const [favorites, setFavorites] = useState<string[]>(["1", "3"])
  const [allProperties, setAllProperties] = useState<any[]>([])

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
  }, [])

  const favoriteProperties = allProperties.filter((p) => favorites.includes(p.id))

  const removeFavorite = (propertyId: string) => {
    setFavorites(favorites.filter((id) => id !== propertyId))
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6">
          <h1 className="text-3xl font-bold">My Favorites</h1>
          <p className="text-muted-foreground mt-2">Properties you've saved for later</p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8">
        {favoriteProperties.length === 0 ? (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground text-lg mb-4">You haven't saved any properties yet.</p>
            <Button asChild className="bg-[#1a5f7a] hover:bg-[#159895]">
              <Link href="/search">Browse Listings</Link>
            </Button>
          </Card>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {favoriteProperties.map((property) => (
              <Card key={property.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48">
                  <Image
                    src={property.images[0] || "/placeholder.svg"}
                    alt={property.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-2 right-2">
                    <Badge className="bg-[#159895] text-white">
                      <CheckCircle2 className="h-3 w-3 mr-1" />
                      Verified
                    </Badge>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-2 left-2 bg-white/90 hover:bg-white"
                    onClick={() => removeFavorite(property.id)}
                  >
                    <Heart className="h-5 w-5 fill-red-500 text-red-500" />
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

                  <Button asChild className="w-full bg-[#1a5f7a] hover:bg-[#159895]">
                    <Link href={`/property/${property.id}`}>View Details</Link>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
