// User types
export type UserRole = "student" | "landlord" | "admin"

export interface User {
  id: string
  email: string
  name: string
  phone: string
  role: UserRole
  studentId?: string // For students
  verificationStatus: "pending" | "verified" | "rejected"
  createdAt: Date
  updatedAt: Date
}

// Property/Listing types
export type PropertyType = "single" | "shared" | "bedsitter" | "apartment"
export type PropertyStatus = "pending" | "verified" | "rejected" | "inactive"

export interface Property {
  id: string
  landlordId: string
  landlord?: User
  title: string
  description: string
  propertyType: PropertyType
  address: string
  distanceFromCampus: number // in km
  latitude?: number
  longitude?: number
  price: number
  securityDeposit: number
  availableRooms: number
  totalRooms: number
  amenities: string[]
  images: string[]
  verificationStatus: PropertyStatus
  verificationNotes?: string
  safetyRating: number // 1-5
  featured: boolean
  createdAt: Date
  updatedAt: Date
}

// Amenities options
export const AMENITIES = [
  "Wi-Fi",
  "Water Supply",
  "Electricity",
  "Security",
  "Parking",
  "Kitchen",
  "Laundry",
  "Study Area",
  "Furnished",
  "Air Conditioning",
  "Heating",
  "Garden/Yard",
] as const

// Booking/Viewing types
export type BookingStatus = "pending" | "confirmed" | "completed" | "cancelled"

export interface Booking {
  id: string
  studentId: string
  student?: User
  propertyId: string
  property?: Property
  viewingDate: Date
  viewingTime: string
  status: BookingStatus
  notes?: string
  createdAt: Date
  updatedAt: Date
}

// Inquiry/Message types
export interface Inquiry {
  id: string
  studentId: string
  student?: User
  propertyId: string
  property?: Property
  landlordId: string
  message: string
  response?: string
  respondedAt?: Date
  createdAt: Date
}

// Favorite/Saved properties
export interface Favorite {
  id: string
  studentId: string
  propertyId: string
  createdAt: Date
}

// Review/Rating types
export interface Review {
  id: string
  studentId: string
  student?: User
  propertyId: string
  rating: number // 1-5
  comment: string
  verified: boolean // Only students who booked can review
  createdAt: Date
  updatedAt: Date
}

// Report types
export type ReportReason = "fraud" | "safety" | "misinformation" | "inappropriate" | "other"

export interface Report {
  id: string
  reporterId: string
  reporter?: User
  propertyId: string
  property?: Property
  reason: ReportReason
  description: string
  status: "pending" | "investigating" | "resolved" | "dismissed"
  resolution?: string
  createdAt: Date
  updatedAt: Date
}

// Search/Filter types
export interface SearchFilters {
  query?: string
  propertyType?: PropertyType[]
  minPrice?: number
  maxPrice?: number
  maxDistance?: number
  amenities?: string[]
  availableOnly?: boolean
  verifiedOnly?: boolean
}

// Stats for admin dashboard
export interface PlatformStats {
  totalProperties: number
  verifiedProperties: number
  pendingProperties: number
  totalUsers: number
  totalStudents: number
  totalLandlords: number
  totalBookings: number
  totalReports: number
  activeListings: number
}
