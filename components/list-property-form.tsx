"use client"

import type React from "react"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AMENITIES } from "@/lib/types"
import { useState } from "react"
import { Upload, X, Check } from "lucide-react"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"

const STEPS = [
  { id: 1, name: "Basic Info", description: "Property details" },
  { id: 2, name: "Location & Pricing", description: "Address and costs" },
  { id: 3, name: "Features & Photos", description: "Amenities and images" },
  { id: 4, name: "Contact & Review", description: "Your information" },
]

export function ListPropertyForm() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([])
  const [images, setImages] = useState<string[]>([])

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files) {
      const newImages = Array.from(files).map((file) => URL.createObjectURL(file))
      setImages([...images, ...newImages])
    }
  }

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    await new Promise((resolve) => setTimeout(resolve, 2000))

    alert(
      "Property listing submitted! Our team will review and verify your property within 24-48 hours. You'll receive an email notification once it's approved.",
    )
    router.push("/landlord/dashboard")
  }

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1)
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="space-y-6">
        <Card className="p-6">
          <nav aria-label="Progress">
            <ol className="flex items-center justify-between">
              {STEPS.map((step, index) => (
                <li
                  key={step.id}
                  className={cn(
                    "flex flex-col items-center gap-2 relative",
                    index !== STEPS.length - 1 ? "flex-1" : "",
                  )}
                >
                  {index !== STEPS.length - 1 && (
                    <div
                      className={cn(
                        "absolute left-1/2 top-5 h-0.5 w-full",
                        step.id < currentStep ? "bg-[#1a5f7a]" : "bg-border",
                      )}
                      style={{ transform: "translateY(-50%)" }}
                    />
                  )}

                  <div className="relative flex items-center justify-center z-10">
                    <div
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-full border-2 bg-background text-sm font-semibold transition-colors",
                        step.id < currentStep && "border-[#1a5f7a] bg-[#1a5f7a] text-white",
                        step.id === currentStep && "border-[#1a5f7a] text-[#1a5f7a]",
                        step.id > currentStep && "border-muted-foreground/30 text-muted-foreground",
                      )}
                    >
                      {step.id < currentStep ? <Check className="h-5 w-5" /> : step.id}
                    </div>
                  </div>

                  <div className="text-center">
                    <p
                      className={cn(
                        "text-sm font-medium",
                        step.id <= currentStep ? "text-foreground" : "text-muted-foreground",
                      )}
                    >
                      {step.name}
                    </p>
                    <p className="text-xs text-muted-foreground hidden sm:block">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </nav>
        </Card>

        {currentStep === 1 && (
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Basic Information</h2>
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Property Title *</Label>
                <Input id="title" placeholder="e.g., Modern 2-Bedroom Near Campus" required />
              </div>

              <div>
                <Label htmlFor="type">Property Type *</Label>
                <Select required>
                  <SelectTrigger id="type">
                    <SelectValue placeholder="Select property type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="single">Single Room</SelectItem>
                    <SelectItem value="shared">Shared Accommodation</SelectItem>
                    <SelectItem value="bedsitter">Bedsitter</SelectItem>
                    <SelectItem value="apartment">Apartment</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  placeholder="Describe your property, its features, and what makes it special..."
                  rows={5}
                  required
                />
              </div>
            </div>
          </Card>
        )}

        {currentStep === 2 && (
          <>
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Location</h2>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="address">Full Address *</Label>
                  <Input id="address" placeholder="Plot number, street name, area" required />
                </div>

                <div>
                  <Label htmlFor="distance">Distance from Campus (km) *</Label>
                  <Input id="distance" type="number" step="0.1" min="0" placeholder="e.g., 1.5" required />
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Pricing & Availability</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="price">Monthly Rent (ZMW) *</Label>
                  <Input id="price" type="number" min="0" placeholder="e.g., 1500" required />
                </div>

                <div>
                  <Label htmlFor="deposit">Security Deposit (ZMW) *</Label>
                  <Input id="deposit" type="number" min="0" placeholder="e.g., 1500" required />
                </div>

                <div>
                  <Label htmlFor="total-rooms">Total Rooms *</Label>
                  <Input id="total-rooms" type="number" min="1" placeholder="e.g., 4" required />
                </div>

                <div>
                  <Label htmlFor="available-rooms">Available Rooms *</Label>
                  <Input id="available-rooms" type="number" min="0" placeholder="e.g., 2" required />
                </div>
              </div>
            </Card>
          </>
        )}

        {currentStep === 3 && (
          <>
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Amenities</h2>
              <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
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
            </Card>

            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Photos *</h2>
              <p className="text-sm text-muted-foreground mb-4">
                Upload at least 3 high-quality photos of your property. Include exterior, rooms, and amenities.
              </p>

              <div className="space-y-4">
                <div className="border-2 border-dashed rounded-lg p-8 text-center">
                  <Label htmlFor="images" className="cursor-pointer">
                    <div className="flex flex-col items-center gap-2">
                      <Upload className="h-10 w-10 text-muted-foreground" />
                      <span className="text-sm font-medium">Click to upload photos</span>
                      <span className="text-xs text-muted-foreground">PNG, JPG up to 10MB each</span>
                    </div>
                  </Label>
                  <Input
                    id="images"
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={handleImageUpload}
                  />
                </div>

                {images.length > 0 && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {images.map((image, index) => (
                      <div key={index} className="relative aspect-square rounded-lg overflow-hidden border">
                        <img
                          src={image || "/placeholder.svg"}
                          alt={`Upload ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                        <Button
                          type="button"
                          variant="destructive"
                          size="icon"
                          className="absolute top-2 right-2 h-8 w-8"
                          onClick={() => removeImage(index)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </Card>
          </>
        )}

        {currentStep === 4 && (
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Contact Information</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="name">Full Name *</Label>
                <Input id="name" placeholder="Your full name" required />
              </div>

              <div>
                <Label htmlFor="phone">Phone Number *</Label>
                <Input id="phone" type="tel" placeholder="+260 XX XXX XXXX" required />
              </div>

              <div className="sm:col-span-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input id="email" type="email" placeholder="your.email@example.com" required />
              </div>
            </div>
          </Card>
        )}

        <div className="flex gap-4">
          {currentStep > 1 && (
            <Button
              type="button"
              variant="outline"
              className="flex-1 bg-transparent"
              onClick={handlePrevious}
              disabled={isSubmitting}
            >
              Previous
            </Button>
          )}

          {currentStep === 1 && (
            <Button
              type="button"
              variant="outline"
              className="flex-1 bg-transparent"
              onClick={() => router.back()}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
          )}

          {currentStep < 4 ? (
            <Button
              type="button"
              className="flex-1 bg-[#1a5f7a] hover:bg-[#159895]"
              onClick={handleNext}
              disabled={isSubmitting}
            >
              Next Step
            </Button>
          ) : (
            <Button type="submit" className="flex-1 bg-[#1a5f7a] hover:bg-[#159895]" disabled={isSubmitting}>
              {isSubmitting ? "Submitting..." : "Submit for Review"}
            </Button>
          )}
        </div>
      </div>
    </form>
  )
}
