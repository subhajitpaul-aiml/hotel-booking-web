export type PropertyType =
  | 'Luxury Hotel'
  | 'Heritage Palace'
  | 'Boutique Resort'
  | 'Mountain Lodge'
  | 'Beachfront Villa'

export type AvailabilityStatus = 'Available' | 'Limited' | 'Last Rooms'

export interface RoomType {
  id: string
  name: string
  sizeSqFt: number
  bedType: string
  maxGuests: number
  pricePerNight: number
  originalPrice?: number
  roomsLeft: number
  perks: string[]
  image: string
  description: string
}

export interface ReviewItem {
  id: string
  guestName: string
  guestLocation: string
  avatar: string
  rating: number
  date: string
  roomStayed: string
  title: string
  comment: string
}

export interface NearbyLandmark {
  name: string
  distance: string
  category: 'Transit' | 'Heritage' | 'Dining' | 'Nature'
}

export interface Hotel {
  id: string
  slug: string
  name: string
  city: string
  neighborhood: string
  address: string
  propertyType: PropertyType
  starRating: 3 | 4 | 5
  reviewScore: number
  reviewCount: number
  popularityScore: number
  pricePerNight: number
  originalPrice?: number
  availability: AvailabilityStatus
  roomsRemaining: number
  featured: boolean
  badge?: string
  shortDescription: string
  description: string
  highlights: string[]
  amenities: string[]
  images: string[]
  rooms: RoomType[]
  checkInTime: string
  checkOutTime: string
  cancellationPolicy: string
  houseRules: string[]
  coordinatesLabel: string
  landmarks: NearbyLandmark[]
  ratingBreakdown: {
    cleanliness: number
    comfort: number
    location: number
    service: number
    value: number
  }
  reviews: ReviewItem[]
}

export interface Destination {
  id: string
  city: string
  state: string
  tagline: string
  description: string
  propertyCount: number
  startingPrice: number
  bestSeason: string
  image: string
}

export interface Testimonial {
  id: string
  name: string
  role: string
  city: string
  hotelName: string
  rating: number
  quote: string
  avatar: string
}

export interface SearchState {
  destination: string
  checkIn: string
  checkOut: string
  adults: number
  children: number
  rooms: number
}

export interface BookingRecord {
  id: string
  hotelId: string
  hotelName: string
  hotelCity: string
  hotelImage: string
  roomName: string
  checkIn: string
  checkOut: string
  nights: number
  guests: number
  rooms: number
  totalPrice: number
  guestName: string
  guestEmail: string
  createdAt: string
  status: 'Confirmed'
}

export interface UserProfile {
  name: string
  email: string
  initials: string
}
