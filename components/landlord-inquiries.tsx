"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { MessageSquare, Send } from "lucide-react"
import { formatDateTime } from "@/lib/utils/format"
import { useState } from "react"

const mockInquiries = [
  {
    id: "1",
    propertyTitle: "Modern 2-Bedroom Near Main Campus",
    studentName: "John Mwansa",
    message: "Hi, is this property still available? I'd like to know more about the security arrangements.",
    createdAt: new Date("2024-03-05"),
    responded: false,
  },
  {
    id: "2",
    propertyTitle: "Self-Contained Bedsitter with Modern Amenities",
    studentName: "Sarah Banda",
    message: "What utilities are included in the rent? Is water available 24/7?",
    createdAt: new Date("2024-03-03"),
    responded: true,
    response: "Hello! Water and electricity are included. We have a backup water tank for 24/7 supply.",
  },
]

export function LandlordInquiries() {
  const [responses, setResponses] = useState<Record<string, string>>({})

  const handleSendResponse = (inquiryId: string) => {
    alert("Response sent to student!")
    setResponses({ ...responses, [inquiryId]: "" })
  }

  return (
    <div className="space-y-4">
      {mockInquiries.map((inquiry) => (
        <Card key={inquiry.id} className="p-6">
          <div className="flex items-start gap-3 mb-4">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-muted">
              <MessageSquare className="h-5 w-5 text-muted-foreground" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold">{inquiry.studentName}</h3>
                {inquiry.responded ? (
                  <Badge className="bg-green-100 text-green-800">Responded</Badge>
                ) : (
                  <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>
                )}
              </div>
              <p className="text-sm text-muted-foreground">{inquiry.propertyTitle}</p>
              <p className="text-xs text-muted-foreground">{formatDateTime(inquiry.createdAt)}</p>
            </div>
          </div>

          <div className="bg-muted/50 p-4 rounded-lg mb-4">
            <p className="text-sm">{inquiry.message}</p>
          </div>

          {inquiry.responded && inquiry.response && (
            <div className="bg-[#159895]/10 p-4 rounded-lg mb-4">
              <p className="text-sm font-medium mb-1">Your Response:</p>
              <p className="text-sm">{inquiry.response}</p>
            </div>
          )}

          {!inquiry.responded && (
            <div className="space-y-3">
              <Textarea
                placeholder="Type your response..."
                value={responses[inquiry.id] || ""}
                onChange={(e) => setResponses({ ...responses, [inquiry.id]: e.target.value })}
                rows={3}
              />
              <Button
                onClick={() => handleSendResponse(inquiry.id)}
                disabled={!responses[inquiry.id]?.trim()}
                className="bg-[#1a5f7a] hover:bg-[#159895]"
              >
                <Send className="h-4 w-4 mr-2" />
                Send Response
              </Button>
            </div>
          )}
        </Card>
      ))}
    </div>
  )
}
