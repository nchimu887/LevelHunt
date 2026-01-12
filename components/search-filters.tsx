"use client"

import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { AMENITIES } from "@/lib/types"
import { useRouter, useSearchParams } from "next/navigation"
import { useState } from "react"
import { formatPrice } from "@/lib/utils/format"

const PROPERTY_TYPES = [
  { value: "single", label: "Single Room" },
  { value: "shared", label: "Shared" },
  { value: "bedsitter", label: "Bedsitter" },
  { value: "apartment", label: "Apartment" },
]

export function SearchFilters() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [priceRange, setPriceRange] = useState(() => {
    const minPrice = Number(searchParams.get("minPrice")) || 0
    const maxPrice = Number(searchParams.get("maxPrice")) || 5000
    return [minPrice, maxPrice]
  })
  const [maxDistance, setMaxDistance] = useState(() => {
    const distance = Number(searchParams.get("maxDistance")) || 5
    return [distance]
  })
  const [selectedTypes, setSelectedTypes] = useState<string[]>(() => {
    return searchParams.get("types")?.split(",").filter(Boolean) || []
  })
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>(() => {
    return searchParams.get("amenities")?.split(",").filter(Boolean) || []
  })
  const [verifiedOnly, setVerifiedOnly] = useState(() => {
    const verified = searchParams.get("verified")
    return verified === null ? true : verified === "true"
  })

  const applyFilters = () => {
    const params = new URLSearchParams()

    if (selectedTypes.length > 0) {
      params.set("types", selectedTypes.join(","))
    }

    if (selectedAmenities.length > 0) {
      params.set("amenities", selectedAmenities.join(","))
    }

    params.set("minPrice", priceRange[0].toString())
    params.set("maxPrice", priceRange[1].toString())
    params.set("maxDistance", maxDistance[0].toString())
    params.set("verified", verifiedOnly.toString())

    router.push(`/search?${params.toString()}`)
  }

  const clearFilters = () => {
    setPriceRange([0, 5000])
    setMaxDistance([5])
    setSelectedTypes([])
    setSelectedAmenities([])
    setVerifiedOnly(true)
    router.push("/search")
  }

  return (
    <Card className="p-4 sticky top-4">
      <h2 className="font-semibold text-lg mb-4">Filters</h2>

      <div className="space-y-6">
        {/* Property Type */}
        <div>
          <Label className="text-base mb-3 block">Property Type</Label>
          <div className="space-y-2">
            {PROPERTY_TYPES.map((type) => (
              <div key={type.value} className="flex items-center gap-2">
                <Checkbox
                  id={`type-${type.value}`}
                  checked={selectedTypes.includes(type.value)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setSelectedTypes([...selectedTypes, type.value])
                    } else {
                      setSelectedTypes(selectedTypes.filter((t) => t !== type.value))
                    }
                  }}
                />
                <Label htmlFor={`type-${type.value}`} className="font-normal cursor-pointer">
                  {type.label}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div>
          <Label className="text-base mb-3 block">
            Price Range: {formatPrice(priceRange[0])} - {formatPrice(priceRange[1])}
          </Label>
          <Slider min={0} max={5000} step={100} value={priceRange} onValueChange={setPriceRange} />
        </div>

        {/* Distance */}
        <div>
          <Label className="text-base mb-3 block">Max Distance: {maxDistance[0]}km from campus</Label>
          <Slider min={0.5} max={5} step={0.5} value={maxDistance} onValueChange={setMaxDistance} />
        </div>

        {/* Amenities */}
        <div>
          <Label className="text-base mb-3 block">Amenities</Label>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {AMENITIES.map((amenity) => (
              <div key={amenity} className="flex items-center gap-2">
                <Checkbox
                  id={`amenity-${amenity}`}
                  checked={selectedAmenities.includes(amenity)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setSelectedAmenities([...selectedAmenities, amenity])
                    } else {
                      setSelectedAmenities(selectedAmenities.filter((a) => a !== amenity))
                    }
                  }}
                />
                <Label htmlFor={`amenity-${amenity}`} className="font-normal cursor-pointer">
                  {amenity}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Verified Only */}
        <div className="flex items-center gap-2">
          <Checkbox
            id="verified"
            checked={verifiedOnly}
            onCheckedChange={(checked) => setVerifiedOnly(checked as boolean)}
          />
          <Label htmlFor="verified" className="font-normal cursor-pointer">
            Show verified properties only
          </Label>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2 pt-4 border-t">
          <Button onClick={applyFilters} className="w-full bg-[#1a5f7a] hover:bg-[#159895]">
            Apply Filters
          </Button>
          <Button onClick={clearFilters} variant="outline" className="w-full bg-transparent">
            Clear All
          </Button>
        </div>
      </div>
    </Card>
  )
}
