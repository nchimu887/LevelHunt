"use client"

import type React from "react"

import type { Review } from "@/lib/types"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Star, CheckCircle2 } from "lucide-react"
import { formatDate, getRatingStars } from "@/lib/utils/format"
import { useState } from "react"

interface PropertyReviewsProps {
  reviews: Review[]
  propertyId: string
}

export function PropertyReviews({ reviews, propertyId }: PropertyReviewsProps) {
  const [showAddReview, setShowAddReview] = useState(false)
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const averageRating = reviews.length > 0 ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : 0

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    alert("Review submitted! Thank you for your feedback.")
    setShowAddReview(false)
    setIsSubmitting(false)
    setRating(5)
    setComment("")
  }

  return (
    <>
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold">Reviews</h2>
            {reviews.length > 0 && (
              <div className="flex items-center gap-2 mt-2">
                <span className="text-3xl font-bold text-[#1a5f7a]">{averageRating.toFixed(1)}</span>
                <div>
                  <div className="text-xl text-[#159895]">{getRatingStars(averageRating)}</div>
                  <p className="text-sm text-muted-foreground">{reviews.length} reviews</p>
                </div>
              </div>
            )}
          </div>
          <Button onClick={() => setShowAddReview(true)} className="bg-[#1a5f7a] hover:bg-[#159895]">
            Write a Review
          </Button>
        </div>

        {reviews.length === 0 ? (
          <p className="text-muted-foreground text-center py-8">No reviews yet. Be the first to review!</p>
        ) : (
          <div className="space-y-4">
            {reviews.map((review) => (
              <div key={review.id} className="border-b pb-4 last:border-0">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium">Student</span>
                      {review.verified && (
                        <Badge variant="outline" className="text-xs">
                          <CheckCircle2 className="h-3 w-3 mr-1" />
                          Verified Stay
                        </Badge>
                      )}
                    </div>
                    <div className="text-[#159895] text-lg">{getRatingStars(review.rating)}</div>
                  </div>
                  <span className="text-sm text-muted-foreground">{formatDate(review.createdAt)}</span>
                </div>
                <p className="text-muted-foreground leading-relaxed">{review.comment}</p>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Dialog open={showAddReview} onOpenChange={setShowAddReview}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Write a Review</DialogTitle>
            <DialogDescription>Share your experience with this property</DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label>Your Rating</Label>
              <div className="flex gap-2 mt-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button key={star} type="button" onClick={() => setRating(star)} className="focus:outline-none">
                    <Star className={`h-8 w-8 ${star <= rating ? "fill-[#159895] text-[#159895]" : "text-gray-300"}`} />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <Label htmlFor="review-comment">Your Review</Label>
              <Textarea
                id="review-comment"
                placeholder="Tell others about your experience with this property..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={5}
                required
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowAddReview(false)}
                className="flex-1 bg-transparent"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={!comment.trim() || isSubmitting}
                className="flex-1 bg-[#1a5f7a] hover:bg-[#159895]"
              >
                {isSubmitting ? "Submitting..." : "Submit Review"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}
