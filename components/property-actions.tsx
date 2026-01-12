"use client"

import type { Property } from "@/lib/types"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Heart, Calendar, MessageSquare, Share2 } from "lucide-react"
import { useState } from "react"
import { BookingDialog } from "@/components/booking-dialog"
import { InquiryDialog } from "@/components/inquiry-dialog"
import { ReportDialog } from "@/components/report-dialog"
import { formatPrice } from "@/lib/utils/format"

interface PropertyActionsProps {
  property: Property
}

export function PropertyActions({ property }: PropertyActionsProps) {
  const [isFavorite, setIsFavorite] = useState(false)
  const [showBooking, setShowBooking] = useState(false)
  const [showInquiry, setShowInquiry] = useState(false)
  const [showReport, setShowReport] = useState(false)

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: property.title,
        text: `Check out this property: ${property.title}`,
        url: window.location.href,
      })
    } else {
      // Fallback: copy to clipboard
      await navigator.clipboard.writeText(window.location.href)
      alert("Link copied to clipboard!")
    }
  }

  const handleWhatsAppChat = () => {
    const phoneNumber = "+260970000000" // Placeholder phone number
    const message = encodeURIComponent(`Hi, I'm interested in ${property.title}`)
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank")
  }

  return (
    <>
      <Card className="p-6 sticky top-4">
        <div className="mb-4">
          <p className="text-sm text-muted-foreground mb-1">Starting from</p>
          <p className="text-3xl font-bold text-[#1a5f7a]">{formatPrice(property.price)}</p>
          <p className="text-sm text-muted-foreground">per month</p>
        </div>

        <div className="space-y-3">
          <Button onClick={handleWhatsAppChat} className="w-full bg-[#25D366] hover:bg-[#20BA5A] text-white" size="lg">
            <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            Chat Landlord on WhatsApp
          </Button>

          <Button
            onClick={() => setShowBooking(true)}
            className="w-full bg-[#1a5f7a] hover:bg-[#159895]"
            size="lg"
            disabled={property.availableRooms === 0}
          >
            <Calendar className="h-5 w-5 mr-2" />
            Book a Viewing
          </Button>

          <Button onClick={() => setShowInquiry(true)} variant="outline" className="w-full bg-transparent" size="lg">
            <MessageSquare className="h-5 w-5 mr-2" />
            Send Inquiry
          </Button>

          <Button
            onClick={() => setShowReport(true)}
            variant="destructive"
            className="w-full bg-red-600 hover:bg-red-700"
            size="lg"
          >
            Report Listing
          </Button>

          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              className={`bg-transparent ${isFavorite ? "text-red-500 border-red-500" : ""}`}
              onClick={() => setIsFavorite(!isFavorite)}
            >
              <Heart className={`h-5 w-5 ${isFavorite ? "fill-red-500" : ""}`} />
            </Button>
            <Button variant="outline" onClick={handleShare} className="bg-transparent">
              <Share2 className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {property.availableRooms === 0 && (
          <p className="text-sm text-muted-foreground text-center mt-4">This property is currently fully booked</p>
        )}
      </Card>

      <BookingDialog open={showBooking} onOpenChange={setShowBooking} property={property} />
      <InquiryDialog open={showInquiry} onOpenChange={setShowInquiry} property={property} />
      <ReportDialog open={showReport} onOpenChange={setShowReport} property={property} />
    </>
  )
}
