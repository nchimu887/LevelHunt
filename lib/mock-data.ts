import type { Property, User, Booking, Review, Report } from "./types"

// Mock users
export const mockUsers: User[] = [
  {
    id: "1",
    email: "john.student@university.zm",
    name: "John Mwansa",
    phone: "+260 97 123 4567",
    role: "student",
    studentId: "LH/2023/001",
    verificationStatus: "verified",
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-01-15"),
  },
  {
    id: "2",
    email: "sarah.landlord@gmail.com",
    name: "Sarah Phiri",
    phone: "+260 96 234 5678",
    role: "landlord",
    verificationStatus: "verified",
    createdAt: new Date("2024-01-10"),
    updatedAt: new Date("2024-01-10"),
  },
  {
    id: "3",
    email: "admin@levelhunt.com",
    name: "Admin User",
    phone: "+260 95 345 6789",
    role: "admin",
    verificationStatus: "verified",
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
]

// Mock properties
export const mockProperties: Property[] = [
  {
    id: "1",
    landlordId: "2",
    title: "Modern 2-Bedroom Near Main Campus",
    description:
      "Spacious and secure boarding house just 1km from the main campus. Features include reliable water supply, 24/7 security, and high-speed internet. Perfect for serious students.",
    propertyType: "shared",
    address: "Plot 123, Freedom Way, Kabwe",
    distanceFromCampus: 1.2,
    price: 1500,
    securityDeposit: 1500,
    availableRooms: 2,
    totalRooms: 4,
    amenities: ["Wi-Fi", "Water Supply", "Electricity", "Security", "Parking", "Kitchen", "Study Area", "Furnished"],
    images: [
      "/modern-bedroom-with-study-desk.jpg",
      "/clean-shared-kitchen.jpg",
      "/secure-compound-with-parking.jpg",
      "/bathroom-with-hot-water.jpg",
    ],
    verificationStatus: "verified",
    safetyRating: 5,
    featured: true,
    createdAt: new Date("2024-02-01"),
    updatedAt: new Date("2024-02-01"),
  },
  {
    id: "2",
    landlordId: "2",
    title: "Affordable Single Room - Walking Distance",
    description:
      "Budget-friendly single room perfect for students. Located in a quiet neighborhood with easy access to campus. Includes basic amenities and friendly neighbors.",
    propertyType: "single",
    address: "Plot 45, University Road, Kabwe",
    distanceFromCampus: 0.8,
    price: 800,
    securityDeposit: 800,
    availableRooms: 1,
    totalRooms: 1,
    amenities: ["Water Supply", "Electricity", "Security", "Shared Kitchen"],
    images: ["/simple-single-room-with-bed.jpg", "/shared-kitchen-space.jpg", "/modern-house-exterior.png"],
    verificationStatus: "verified",
    safetyRating: 4,
    featured: false,
    createdAt: new Date("2024-02-05"),
    updatedAt: new Date("2024-02-05"),
  },
  {
    id: "3",
    landlordId: "2",
    title: "Self-Contained Bedsitter with Modern Amenities",
    description:
      "Fully furnished bedsitter with private bathroom and kitchenette. Includes Wi-Fi, DSTV, and backup water supply. Ideal for postgraduate students or working professionals.",
    propertyType: "bedsitter",
    address: "Plot 78, Independence Avenue, Kabwe",
    distanceFromCampus: 2.5,
    price: 2200,
    securityDeposit: 2200,
    availableRooms: 1,
    totalRooms: 1,
    amenities: [
      "Wi-Fi",
      "Water Supply",
      "Electricity",
      "Security",
      "Parking",
      "Kitchen",
      "Furnished",
      "Air Conditioning",
    ],
    images: ["/modern-bedsitter-with-kitchenette.jpg", "/private-bathroom-shower.png", "/furnished-living-space.jpg"],
    verificationStatus: "verified",
    safetyRating: 5,
    featured: true,
    createdAt: new Date("2024-02-10"),
    updatedAt: new Date("2024-02-10"),
  },
  {
    id: "4",
    landlordId: "2",
    title: "Spacious 4-Bedroom Apartment for Sharing",
    description:
      "Large apartment suitable for 4 students. Each room is spacious with good natural lighting. Shared living room, kitchen, and two bathrooms. Secure compound with 24/7 security guard.",
    propertyType: "apartment",
    address: "Block B, University Heights, Kabwe",
    distanceFromCampus: 1.8,
    price: 1200,
    securityDeposit: 1200,
    availableRooms: 3,
    totalRooms: 4,
    amenities: ["Water Supply", "Electricity", "Security", "Parking", "Kitchen", "Study Area", "Laundry"],
    images: ["/spacious-bedroom-in-apartment.jpg", "/shared-living-room.jpg", "/modern-apartment-exterior.png"],
    verificationStatus: "verified",
    safetyRating: 4,
    featured: false,
    createdAt: new Date("2024-02-12"),
    updatedAt: new Date("2024-02-12"),
  },
  {
    id: "5",
    landlordId: "2",
    title: "Budget Room - Basic Amenities",
    description:
      "Affordable accommodation for students on a tight budget. Basic room with shared facilities. Water and electricity included in rent.",
    propertyType: "single",
    address: "Plot 234, Munkoyo Road, Kabwe",
    distanceFromCampus: 3.0,
    price: 600,
    securityDeposit: 600,
    availableRooms: 2,
    totalRooms: 3,
    amenities: ["Water Supply", "Electricity", "Shared Kitchen"],
    images: ["/basic-student-room.jpg", "/shared-facilities.jpg"],
    verificationStatus: "verified",
    safetyRating: 3,
    featured: false,
    createdAt: new Date("2024-02-15"),
    updatedAt: new Date("2024-02-15"),
  },
  {
    id: "6",
    landlordId: "2",
    title: "New Listing - Pending Verification",
    description:
      "Brand new 3-bedroom house near campus. This listing is currently under verification by the admin team.",
    propertyType: "shared",
    address: "Plot 156, Campus Drive, Kabwe",
    distanceFromCampus: 1.5,
    price: 1400,
    securityDeposit: 1400,
    availableRooms: 3,
    totalRooms: 3,
    amenities: ["Wi-Fi", "Water Supply", "Electricity", "Security"],
    images: ["/new-house-exterior.jpg"],
    verificationStatus: "pending",
    safetyRating: 0,
    featured: false,
    createdAt: new Date("2024-03-01"),
    updatedAt: new Date("2024-03-01"),
  },
]

// Mock bookings
export const mockBookings: Booking[] = [
  {
    id: "1",
    studentId: "1",
    propertyId: "1",
    viewingDate: new Date("2024-03-15"),
    viewingTime: "14:00",
    status: "confirmed",
    notes: "Looking forward to viewing this property",
    createdAt: new Date("2024-03-01"),
    updatedAt: new Date("2024-03-01"),
  },
  {
    id: "2",
    studentId: "1",
    propertyId: "3",
    viewingDate: new Date("2024-03-20"),
    viewingTime: "10:00",
    status: "pending",
    createdAt: new Date("2024-03-05"),
    updatedAt: new Date("2024-03-05"),
  },
]

// Mock reviews
export const mockReviews: Review[] = [
  {
    id: "1",
    studentId: "1",
    propertyId: "1",
    rating: 5,
    comment:
      "Excellent place! The landlord is very responsive and the house is exactly as described. Highly recommend!",
    verified: true,
    createdAt: new Date("2024-02-20"),
    updatedAt: new Date("2024-02-20"),
  },
  {
    id: "2",
    studentId: "1",
    propertyId: "2",
    rating: 4,
    comment: "Good value for money. Basic but clean and safe. Perfect for students on a budget.",
    verified: true,
    createdAt: new Date("2024-02-25"),
    updatedAt: new Date("2024-02-25"),
  },
]

// Mock reports
export const mockReports: Report[] = [
  {
    id: "1",
    reporterId: "1",
    propertyId: "5",
    reason: "safety",
    description: "The security situation in this area is concerning. There have been recent incidents.",
    status: "investigating",
    createdAt: new Date("2024-03-01"),
    updatedAt: new Date("2024-03-01"),
  },
]

// Helper functions to work with mock data
export function getPropertyById(id: string): Property | undefined {
  return mockProperties.find((p) => p.id === id)
}

export function getPropertiesByLandlord(landlordId: string): Property[] {
  return mockProperties.filter((p) => p.landlordId === landlordId)
}

export function getVerifiedProperties(): Property[] {
  return mockProperties.filter((p) => p.verificationStatus === "verified")
}

export function getUserById(id: string): User | undefined {
  return mockUsers.find((u) => u.id === id)
}

export function getBookingsByStudent(studentId: string): Booking[] {
  return mockBookings.filter((b) => b.studentId === studentId)
}

export function getReviewsByProperty(propertyId: string): Review[] {
  return mockReviews.filter((r) => r.propertyId === propertyId)
}
