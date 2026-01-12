"use client"

import type { Property } from "@/lib/types"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle, XCircle, Eye, MapPin } from "lucide-react"
import { formatPrice, getPropertyTypeLabel, getStatusBadgeColor } from "@/lib/utils/format"
import Image from "next/image"
import { useState, useEffect } from "react"

interface AdminPropertiesProps {
  properties: Property[]
  defaultFilter?: "all" | "pending" | "verified"
}

export function AdminProperties({ properties, defaultFilter = "pending" }: AdminPropertiesProps) {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null)
  const [showReviewDialog, setShowReviewDialog] = useState(false)
  const [verificationNotes, setVerificationNotes] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [activeTab, setActiveTab] = useState(defaultFilter)

  useEffect(() => {
    if (defaultFilter === "all") {
      setActiveTab("pending")
    } else {
      setActiveTab(defaultFilter)
    }
  }, [defaultFilter])

  const pendingProperties = properties.filter((p) => p.verificationStatus === "pending")
  const verifiedProperties = properties.filter((p) => p.verificationStatus === "verified")
  const rejectedProperties = properties.filter((p) => p.verificationStatus === "rejected")

  const handleApprove = async () => {
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    alert("Property approved and published!")
    setShowReviewDialog(false)
    setSelectedProperty(null)
    setVerificationNotes("")
    setIsSubmitting(false)
  }

  const handleReject = async () => {
    if (!verificationNotes.trim()) {
      alert("Please provide a reason for rejection")
      return
    }
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    alert("Property rejected. Landlord will be notified.")
    setShowReviewDialog(false)
    setSelectedProperty(null)
    setVerificationNotes("")
    setIsSubmitting(false)
  }

  const PropertyCard = ({ property }: { property: Property }) => (
    <Card className="overflow-hidden">
      <div className="flex flex-col sm:flex-row">
        <div className="relative w-full sm:w-48 h-48 flex-shrink-0">
          <Image src={property.images[0] || "/placeholder.svg"} alt={property.title} fill className="object-cover" />
        </div>

        <div className="flex-1 p-4">
          <div className="flex items-start justify-between gap-4 mb-2">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="outline">{getPropertyTypeLabel(property.propertyType)}</Badge>
                <Badge className={getStatusBadgeColor(property.verificationStatus)}>
                  {property.verificationStatus}
                </Badge>
              </div>
              <h3 className="font-semibold text-lg mb-1">{property.title}</h3>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>{property.address}</span>
              </div>
            </div>
            <p className="text-xl font-bold text-[#1a5f7a]">{formatPrice(property.price)}</p>
          </div>

          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{property.description}</p>

          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              className="bg-transparent"
              onClick={() => window.open(`/property/${property.id}`, "_blank")}
            >
              <Eye className="h-4 w-4 mr-1" />
              View
            </Button>
            {property.verificationStatus === "pending" && (
              <Button
                size="sm"
                className="bg-[#1a5f7a] hover:bg-[#159895]"
                onClick={() => {
                  setSelectedProperty(property)
                  setShowReviewDialog(true)
                }}
              >
                Review
              </Button>
            )}
          </div>
        </div>
      </div>
    </Card>
  )

  return (
    <>
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="bg-white">
          <TabsTrigger value="pending">Pending ({pendingProperties.length})</TabsTrigger>
          <TabsTrigger value="verified">Verified ({verifiedProperties.length})</TabsTrigger>
          <TabsTrigger value="rejected">Rejected ({rejectedProperties.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="space-y-4">
          {pendingProperties.length === 0 ? (
            <Card className="p-12 text-center">
              <p className="text-muted-foreground">No pending properties</p>
            </Card>
          ) : (
            pendingProperties.map((property) => <PropertyCard key={property.id} property={property} />)
          )}
        </TabsContent>

        <TabsContent value="verified" className="space-y-4">
          {verifiedProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </TabsContent>

        <TabsContent value="rejected" className="space-y-4">
          {rejectedProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </TabsContent>
      </Tabs>

      {/* Review Dialog */}
      <Dialog open={showReviewDialog} onOpenChange={setShowReviewDialog}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Review Property</DialogTitle>
            <DialogDescription>Verify property details and approve or reject the listing</DialogDescription>
          </DialogHeader>

          {selectedProperty && (
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">{selectedProperty.title}</h3>
                <p className="text-sm text-muted-foreground">{selectedProperty.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Type:</span>
                  <span className="ml-2 font-medium">{getPropertyTypeLabel(selectedProperty.propertyType)}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Price:</span>
                  <span className="ml-2 font-medium">{formatPrice(selectedProperty.price)}/month</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Rooms:</span>
                  <span className="ml-2 font-medium">
                    {selectedProperty.availableRooms}/{selectedProperty.totalRooms}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground">Distance:</span>
                  <span className="ml-2 font-medium">{selectedProperty.distanceFromCampus}km</span>
                </div>
              </div>

              <div>
                <Label htmlFor="notes">Verification Notes (Required for rejection)</Label>
                <Textarea
                  id="notes"
                  placeholder="Add notes about the verification or reasons for rejection..."
                  value={verificationNotes}
                  onChange={(e) => setVerificationNotes(e.target.value)}
                  rows={3}
                />
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={handleReject}
                  variant="outline"
                  className="flex-1 text-red-600 hover:text-red-700 bg-transparent"
                  disabled={isSubmitting}
                >
                  <XCircle className="h-4 w-4 mr-2" />
                  Reject
                </Button>
                <Button
                  onClick={handleApprove}
                  className="flex-1 bg-[#159895] hover:bg-[#1a5f7a]"
                  disabled={isSubmitting}
                >
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Approve
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
