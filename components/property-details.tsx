import type { Property } from "@/lib/types"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import {
  MapPin,
  BedDouble,
  CheckCircle2,
  Shield,
  Wifi,
  Droplet,
  Zap,
  Car,
  ChefHat,
  WashingMachine,
  BookOpen,
  Sofa,
  Wind,
  Flame,
  Trees,
} from "lucide-react"
import { formatPrice, formatDistance, getPropertyTypeLabel, getRatingStars } from "@/lib/utils/format"

interface PropertyDetailsProps {
  property: Property
}

const amenityIcons: Record<string, any> = {
  "Wi-Fi": Wifi,
  "Water Supply": Droplet,
  Electricity: Zap,
  Security: Shield,
  Parking: Car,
  Kitchen: ChefHat,
  Laundry: WashingMachine,
  "Study Area": BookOpen,
  Furnished: Sofa,
  "Air Conditioning": Wind,
  Heating: Flame,
  "Garden/Yard": Trees,
}

export function PropertyDetails({ property }: PropertyDetailsProps) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-3">
          <Badge variant="outline" className="text-base">
            {getPropertyTypeLabel(property.propertyType)}
          </Badge>
          {property.verificationStatus === "verified" && (
            <Badge className="bg-[#159895] text-white">
              <CheckCircle2 className="h-4 w-4 mr-1" />
              Verified Property
            </Badge>
          )}
        </div>
        <h1 className="text-3xl font-bold mb-3 text-balance">{property.title}</h1>
        <div className="flex items-center gap-2 text-muted-foreground">
          <MapPin className="h-5 w-5" />
          <span>
            {property.address} • {formatDistance(property.distanceFromCampus)}
          </span>
        </div>
      </div>

      {/* Price & Availability */}
      <Card className="p-6">
        <div className="grid gap-6 sm:grid-cols-3">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Monthly Rent</p>
            <p className="text-3xl font-bold text-[#1a5f7a]">{formatPrice(property.price)}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Security Deposit</p>
            <p className="text-2xl font-semibold">{formatPrice(property.securityDeposit)}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Available Rooms</p>
            <p className="text-2xl font-semibold flex items-center gap-2">
              <BedDouble className="h-6 w-6 text-muted-foreground" />
              {property.availableRooms} of {property.totalRooms}
            </p>
          </div>
        </div>
      </Card>

      {/* Safety Rating */}
      {property.safetyRating > 0 && (
        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#159895]/10">
              <Shield className="h-6 w-6 text-[#159895]" />
            </div>
            <div>
              <p className="font-semibold">Safety Rating</p>
              <p className="text-2xl text-[#159895]">{getRatingStars(property.safetyRating)}</p>
            </div>
          </div>
        </Card>
      )}

      {/* Description */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-3">About This Property</h2>
        <p className="text-muted-foreground leading-relaxed">{property.description}</p>
      </Card>

      {/* Amenities */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Amenities</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {property.amenities.map((amenity) => {
            const Icon = amenityIcons[amenity] || CheckCircle2
            return (
              <div key={amenity} className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-muted">
                  <Icon className="h-5 w-5 text-[#1a5f7a]" />
                </div>
                <span className="font-medium">{amenity}</span>
              </div>
            )
          })}
        </div>
      </Card>
    </div>
  )
}
