"use client"

import type React from "react"

import type { Property, ReportReason } from "@/lib/types"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useState } from "react"

interface ReportDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  property: Property
}

const REPORT_REASONS: { value: ReportReason; label: string; description: string }[] = [
  { value: "fraud", label: "Fraudulent Listing", description: "This property doesn't exist or is misrepresented" },
  { value: "safety", label: "Safety Concerns", description: "There are safety issues with this property" },
  {
    value: "misinformation",
    label: "Incorrect Information",
    description: "The listing contains false or misleading details",
  },
  {
    value: "inappropriate",
    label: "Inappropriate Content",
    description: "The listing contains inappropriate material",
  },
  { value: "other", label: "Other", description: "Another reason not listed above" },
]

export function ReportDialog({ open, onOpenChange, property }: ReportDialogProps) {
  const [reason, setReason] = useState<ReportReason>("fraud")
  const [description, setDescription] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    alert("Report submitted. Our team will review this property shortly. Thank you for helping keep our platform safe.")
    onOpenChange(false)
    setIsSubmitting(false)
    setReason("fraud")
    setDescription("")
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Report Property</DialogTitle>
          <DialogDescription>Help us maintain a safe platform by reporting issues</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label>Reason for Report</Label>
            <RadioGroup value={reason} onValueChange={(value) => setReason(value as ReportReason)} className="mt-2">
              {REPORT_REASONS.map((item) => (
                <div key={item.value} className="flex items-start space-x-2 mb-3">
                  <RadioGroupItem value={item.value} id={item.value} className="mt-1" />
                  <Label htmlFor={item.value} className="font-normal cursor-pointer">
                    <span className="font-medium block">{item.label}</span>
                    <span className="text-sm text-muted-foreground">{item.description}</span>
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          <div>
            <Label htmlFor="description">Additional Details</Label>
            <Textarea
              id="description"
              placeholder="Please provide more information about your concern..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              required
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1 bg-transparent"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={!description.trim() || isSubmitting}
              className="flex-1 bg-[#1a5f7a] hover:bg-[#159895]"
            >
              {isSubmitting ? "Submitting..." : "Submit Report"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
