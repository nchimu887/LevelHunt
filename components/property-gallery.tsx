"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent } from "@/components/ui/dialog"

interface PropertyGalleryProps {
  images: string[]
  title: string
}

export function PropertyGallery({ images, title }: PropertyGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(0)
  const [isOpen, setIsOpen] = useState(false)

  const nextImage = () => {
    setSelectedImage((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setSelectedImage((prev) => (prev - 1 + images.length) % images.length)
  }

  return (
    <>
      <div className="bg-black">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-4 gap-2 h-[400px] md:h-[500px]">
            {/* Main image */}
            <div className="col-span-4 md:col-span-3 relative cursor-pointer" onClick={() => setIsOpen(true)}>
              <Image src={images[0] || "/placeholder.svg"} alt={title} fill className="object-cover" />
            </div>

            {/* Thumbnail grid */}
            <div className="hidden md:grid grid-rows-2 gap-2">
              {images.slice(1, 3).map((image, index) => (
                <div key={index} className="relative cursor-pointer" onClick={() => setIsOpen(true)}>
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`${title} ${index + 2}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
              {images.length > 3 && (
                <div
                  className="relative cursor-pointer bg-black/50 flex items-center justify-center"
                  onClick={() => setIsOpen(true)}
                >
                  <Image
                    src={images[3] || "/placeholder.svg"}
                    alt={`${title} 4`}
                    fill
                    className="object-cover opacity-50"
                  />
                  <span className="relative z-10 text-white font-semibold text-xl">+{images.length - 3} more</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Full screen gallery dialog */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-5xl h-[90vh] p-0">
          <div className="relative h-full flex items-center justify-center bg-black">
            <Image
              src={images[selectedImage] || "/placeholder.svg"}
              alt={`${title} ${selectedImage + 1}`}
              fill
              className="object-contain"
            />

            <Button
              variant="ghost"
              size="icon"
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white"
              onClick={prevImage}
            >
              <ChevronLeft className="h-8 w-8" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white"
              onClick={nextImage}
            >
              <ChevronRight className="h-8 w-8" />
            </Button>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 text-white px-4 py-2 rounded-full text-sm">
              {selectedImage + 1} / {images.length}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
