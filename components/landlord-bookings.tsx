"use client"

import type { Booking } from "@/lib/types"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"
import { formatDate, getStatusBadgeColor } from "@/lib/utils/format"
import { Calendar, Clock, CheckCircle, XCircle } from "lucide-react"

interface LandlordBookingsProps {
  bookings: Booking[]
}

export function LandlordBookings({ bookings }: LandlordBookingsProps) {
  const [propertiesMap, setPropertiesMap] = useState<Record<string, any>>({})

  useEffect(() => {
    let mounted = true
    const ids = bookings.map((b) => b.propertyId)
    Promise.all(ids.map((id) => fetch(`/api/properties/${id}`).then((r) => r.json()).then((j) => j.property).catch(() => null)))
      .then((results) => {
        if (!mounted) return
        const map: Record<string, any> = {}
        results.forEach((p) => { if (p) map[p.id] = p })
        setPropertiesMap(map)
      })
      .catch(() => {})

    return () => { mounted = false }
  }, [bookings])
  const handleConfirm = (bookingId: string) => {
    alert("Booking confirmed! The student will be notified.")
  }

  const handleReject = (bookingId: string) => {
    alert("Booking cancelled.")
  }

  if (bookings.length === 0) {
    return (
      <Card className="p-12 text-center">
        <p className="text-muted-foreground">No booking requests yet.</p>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {bookings.map((booking) => {
        const property = propertiesMap[booking.propertyId]
        if (!property) return null

        return (
          <Card key={booking.id} className="p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-semibold text-lg">{property.title}</h3>
                  <Badge className={getStatusBadgeColor(booking.status)}>{booking.status}</Badge>
                </div>

                <div className="space-y-1 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>{formatDate(booking.viewingDate)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span>{booking.viewingTime}</span>
                  </div>
                </div>

                {booking.notes && <p className="text-sm text-muted-foreground mt-3 italic">Note: {booking.notes}</p>}
              </div>

              {booking.status === "pending" && (
                <div className="flex gap-2">
                  <Button
                    onClick={() => handleConfirm(booking.id)}
                    className="bg-[#159895] hover:bg-[#1a5f7a]"
                    size="sm"
                  >
                    <CheckCircle className="h-4 w-4 mr-1" />
                    Confirm
                  </Button>
                  <Button
                    onClick={() => handleReject(booking.id)}
                    variant="outline"
                    size="sm"
                    className="bg-transparent"
                  >
                    <XCircle className="h-4 w-4 mr-1" />
                    Decline
                  </Button>
                </div>
              )}
            </div>
          </Card>
        )
      })}
    </div>
  )
}
