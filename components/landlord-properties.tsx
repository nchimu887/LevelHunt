import type { Property } from "@/lib/types"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, BedDouble, Eye, Edit, Trash2 } from "lucide-react"
import { formatPrice, getPropertyTypeLabel, getStatusBadgeColor } from "@/lib/utils/format"
import Image from "next/image"
import Link from "next/link"

interface LandlordPropertiesProps {
  properties: Property[]
}

export function LandlordProperties({ properties }: LandlordPropertiesProps) {
  if (properties.length === 0) {
    return (
      <Card className="p-12 text-center">
        <p className="text-muted-foreground text-lg mb-4">You haven't listed any properties yet.</p>
        <Button asChild className="bg-[#1a5f7a] hover:bg-[#159895]">
          <Link href="/landlord/list-property">List Your First Property</Link>
        </Button>
      </Card>
    )
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {properties.map((property) => (
        <Card key={property.id} className="overflow-hidden">
          <div className="relative h-48">
            <Image src={property.images[0] || "/placeholder.svg"} alt={property.title} fill className="object-cover" />
            <div className="absolute top-2 right-2">
              <Badge className={getStatusBadgeColor(property.verificationStatus)}>{property.verificationStatus}</Badge>
            </div>
          </div>

          <div className="p-4">
            <Badge variant="outline" className="mb-2">
              {getPropertyTypeLabel(property.propertyType)}
            </Badge>
            <h3 className="font-semibold text-lg mb-2 text-balance">{property.title}</h3>

            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
              <MapPin className="h-4 w-4" />
              <span className="line-clamp-1">{property.address}</span>
            </div>

            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-xl font-bold text-[#1a5f7a]">{formatPrice(property.price)}</p>
                <p className="text-xs text-muted-foreground">per month</p>
              </div>
              <div className="flex items-center gap-1 text-sm">
                <BedDouble className="h-4 w-4 text-muted-foreground" />
                <span>
                  {property.availableRooms}/{property.totalRooms}
                </span>
              </div>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="flex-1 bg-transparent" asChild>
                <Link href={`/property/${property.id}`}>
                  <Eye className="h-4 w-4 mr-1" />
                  View
                </Link>
              </Button>
              <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                <Edit className="h-4 w-4 mr-1" />
                Edit
              </Button>
              <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700 bg-transparent">
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
