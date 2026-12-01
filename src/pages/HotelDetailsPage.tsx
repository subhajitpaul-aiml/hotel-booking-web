import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  BadgeCheck,
  BedDouble,
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Coffee,
  Dumbbell,
  Heart,
  Images,
  MapPin,
  Maximize2,
  Plane,
  Share2,
  ShieldCheck,
  Sparkles,
  Star,
  Tag,
  Users,
  Utensils,
  Waves,
  Wifi,
  X,
} from 'lucide-react'
import { HOTELS } from '../data/hotels'
import type { ReviewItem } from '../types/hotel'
import { useStayora } from '../context/StayoraContext'
import { calculateNights, formatDisplayDate, formatPrice, TODAY_ISO } from '../utils/formatters'
import { ImageWithFallback } from '../components/ImageWithFallback'

const AMENITY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'Infinity Pool': Waves,
  'Luxury Spa': Sparkles,
  'Free Wi-Fi': Wifi,
  'Breakfast Included': Coffee,
  'Fine Dining': Utensils,
  'Airport Shuttle': Plane,
  'Fitness Center': Dumbbell,
  'Scenic View': MapPin,
  'Concierge 24/7': Clock,
  'Pet Friendly': Heart,
}

export const HotelDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const hotel = HOTELS.find((h) => h.id === id) || HOTELS[0]

  const { search, setSearch, isFavorite, toggleFavorite, currency, user, addBooking, showToast } =
    useStayora()

  const [selectedRoomId, setSelectedRoomId] = useState(hotel.rooms[0].id)
  const [promoInput, setPromoInput] = useState('')
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; discountPct: number } | null>(
    null
  )
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)

  // Reviews local state
  const [reviews, setReviews] = useState<ReviewItem[]>(hotel.reviews)
  const [showReviewForm, setShowReviewForm] = useState(false)
  const [revName, setRevName] = useState('')
  const [revTitle, setRevTitle] = useState('')
  const [revComment, setRevComment] = useState('')

  // Booking modal state
  const [bookingModalOpen, setBookingModalOpen] = useState(false)
  const [guestName, setGuestName] = useState(user?.name || '')
  const [guestEmail, setGuestEmail] = useState(user?.email || '')
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setSelectedRoomId(hotel.rooms[0].id)
    setReviews(hotel.reviews)
    setAppliedPromo(null)
    setPromoInput('')
    setConfirmedRef(null)
  }, [hotel])

  useEffect(() => {
    if (user) {
      setGuestName(user.name)
      setGuestEmail(user.email)
    }
  }, [user])

  const selectedRoom = hotel.rooms.find((r) => r.id === selectedRoomId) || hotel.rooms[0]
  const nights = calculateNights(search.checkIn, search.checkOut)
  const baseSubtotal = selectedRoom.pricePerNight * nights * search.rooms
  const discountAmount = appliedPromo
    ? Math.round((baseSubtotal * appliedPromo.discountPct) / 100)
    : 0
  const taxableAmount = baseSubtotal - discountAmount
  const taxesAndFees = Math.round(taxableAmount * 0.12)
  const totalAmount = taxableAmount + taxesAndFees
  const favored = isFavorite(hotel.id)

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault()
    const normalized = promoInput.trim().toUpperCase()
    if (normalized === 'STAYORA25') {
      setAppliedPromo({ code: 'STAYORA25', discountPct: 25 })
      showToast('25% Heritage Privilege discount applied!')
    } else if (normalized === 'WELCOME10') {
      setAppliedPromo({ code: 'WELCOME10', discountPct: 10 })
      showToast('10% Welcome discount applied!')
    } else {
      showToast('Try code STAYORA25 or WELCOME10')
    }
  }

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {})
    showToast('Property link copied to clipboard')
  }

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault()
    if (!revName.trim() || !revComment.trim()) return
    const nextReview: ReviewItem = {
      id: `rev-${Date.now()}`,
      guestName: revName.trim(),
      guestLocation: 'Verified Stayora Guest',
      avatar:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      rating: 5,
      date: 'December 2026',
      roomStayed: selectedRoom.name,
      title: revTitle.trim() || 'Memorable stay',
      comment: revComment.trim(),
    }
    setReviews((prev) => [nextReview, ...prev])
    setRevName('')
    setRevTitle('')
    setRevComment('')
    setShowReviewForm(false)
    showToast('Thank you for sharing your review')
  }

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault()
    const record = addBooking({
      hotelId: hotel.id,
      hotelName: hotel.name,
      hotelCity: hotel.city,
      hotelImage: hotel.images[0],
      roomName: selectedRoom.name,
      checkIn: search.checkIn,
      checkOut: search.checkOut,
      nights,
      guests: search.adults + search.children,
      rooms: search.rooms,
      totalPrice: totalAmount,
      guestName: guestName.trim() || 'Valued Guest',
      guestEmail: guestEmail.trim() || 'guest@stayora.in',
    })
    setConfirmedRef(record.id)
    showToast(`Reservation ${record.id} confirmed!`)
  }

  return (
    <div className="pt-22 pb-24 bg-[#FAF8F5] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5 text-xs text-[#5A6778]">
          <div className="flex items-center gap-2">
            <Link
              to="/explore"
              className="inline-flex items-center gap-1 font-semibold text-[#0F2138] hover:text-[#A8843E]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Explore
            </Link>
            <span>/</span>
            <Link to={`/explore?destination=${encodeURIComponent(hotel.city)}`} className="hover:underline">
              {hotel.city}
            </Link>
            <span>/</span>
            <span className="text-[#0F2138] font-medium truncate max-w-[200px] sm:max-w-none">
              {hotel.name}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#E6DDD0] text-[#0F2138] font-medium hover:border-[#0F2138] transition-colors cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              Share
            </button>
            <button
              type="button"
              onClick={() => toggleFavorite(hotel.id, hotel.name)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#E6DDD0] text-[#0F2138] font-medium hover:border-[#0F2138] transition-colors cursor-pointer"
            >
              <Heart
                className={`w-3.5 h-3.5 ${
                  favored ? 'fill-[#C5A059] text-[#C5A059]' : 'text-[#0F2138]'
                }`}
              />
              {favored ? 'Saved' : 'Save'}
            </button>
          </div>
        </div>

        {/* HOTEL HEADER */}
        <div className="mb-6">
          <div className="flex flex-wrap items-center gap-2.5 mb-2">
            <span className="px-3 py-1 rounded-full bg-[#0F2138] text-[#E4CF9E] text-[11px] font-semibold uppercase tracking-wider">
              {hotel.propertyType}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-[#E6DDD0] text-[11px] font-semibold text-[#0F2138]">
              <BadgeCheck className="w-3.5 h-3.5 text-[#C5A059]" />
              Stayora Verified
            </span>
            <div className="flex items-center gap-0.5 ml-1">
              {Array.from({ length: hotel.starRating }).map((_, idx) => (
                <Star key={idx} className="w-3.5 h-3.5 fill-[#C5A059] text-[#C5A059]" />
              ))}
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-[#0F2138]">{hotel.name}</h1>
              <p className="inline-flex items-center gap-1.5 text-sm text-[#5A6778] mt-1.5">
                <MapPin className="w-4 h-4 text-[#C5A059] shrink-0" />
                {hotel.address}
              </p>
            </div>

            <div className="flex items-center gap-3 bg-white px-4 py-2.5 rounded-2xl border border-[#E6DDD0] shrink-0">
              <span className="px-2.5 py-1 rounded-lg bg-[#0F2138] text-white text-sm font-bold">
                {hotel.reviewScore.toFixed(1)}
              </span>
              <div>
                <p className="text-xs font-bold text-[#0F2138]">Exceptional Stay</p>
                <p className="text-[11px] text-[#5A6778]">{hotel.reviewCount + (reviews.length - hotel.reviews.length)} verified reviews</p>
              </div>
            </div>
          </div>
        </div>

        {/* IMAGE GALLERY */}
        <div className="relative grid grid-cols-1 md:grid-cols-4 gap-3 rounded-3xl overflow-hidden mb-10 shadow-card">
          <div
            onClick={() => setLightboxIdx(0)}
            className="md:col-span-2 md:row-span-2 aspect-[16/10] md:aspect-auto md:h-[430px] overflow-hidden cursor-pointer group"
          >
            <ImageWithFallback
              src={hotel.images[0]}
              alt={`${hotel.name} primary view`}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
          {hotel.images.slice(1, 5).map((img, idx) => (
            <div
              key={img + idx}
              onClick={() => setLightboxIdx(idx + 1)}
              className="hidden md:block h-[209px] overflow-hidden cursor-pointer group"
            >
              <ImageWithFallback
                src={img}
                alt={`${hotel.name} gallery ${idx + 2}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
          <button
            type="button"
            onClick={() => setLightboxIdx(0)}
            className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/95 backdrop-blur-sm text-[#0F2138] text-xs font-bold shadow-md hover:bg-white transition-colors cursor-pointer"
          >
            <Images className="w-4 h-4 text-[#C5A059]" />
            Show all {hotel.images.length} photos
          </button>
        </div>

        {/* MAIN 2-COLUMN BODY + STICKY BOOKING CARD */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-8 space-y-10">
            {/* Description */}
            <section className="bg-white rounded-3xl border border-[#E6DDD0] p-6 md:p-8 shadow-card space-y-5">
              <h2 className="text-2xl font-bold text-[#0F2138]">About this Sanctuary</h2>
              <p className="text-sm md:text-base text-[#4A5568] leading-relaxed">
                {hotel.description}
              </p>

              <div className="pt-4 border-t border-[#F3EFE8]">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#A8843E] mb-3">
                  Property Highlights
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {hotel.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#0F2138] font-medium"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Available Room Types */}
            <section id="rooms-section" className="space-y-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A8843E]">
                  Accommodations
                </span>
                <h2 className="text-2xl font-bold text-[#0F2138] mt-1">
                  Available Room Types &amp; Rates
                </h2>
              </div>

              <div className="space-y-4">
                {hotel.rooms.map((room) => {
                  const isSelected = room.id === selectedRoom.id
                  return (
                    <div
                      key={room.id}
                      className={`bg-white rounded-2xl border p-5 transition-all flex flex-col sm:flex-row gap-5 ${
                        isSelected
                          ? 'border-[#0F2138] ring-2 ring-[#C5A059]/35 shadow-card-hover'
                          : 'border-[#E6DDD0] shadow-card'
                      }`}
                    >
                      <ImageWithFallback
                        src={room.image}
                        alt={room.name}
                        className="w-full sm:w-48 h-36 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 flex flex-col justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className="text-lg font-bold text-[#0F2138]">{room.name}</h3>
                            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                              {room.roomsLeft} {room.roomsLeft === 1 ? 'room' : 'rooms'} left
                            </span>
                          </div>
                          <p className="text-xs text-[#5A6778] mt-1">{room.description}</p>

                          <div className="flex flex-wrap items-center gap-4 text-xs text-[#0F2138]/85 font-medium mt-3">
                            <span className="inline-flex items-center gap-1">
                              <Maximize2 className="w-3.5 h-3.5 text-[#C5A059]" />
                              {room.sizeSqFt} sq ft
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <BedDouble className="w-3.5 h-3.5 text-[#C5A059]" />
                              {room.bedType}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Users className="w-3.5 h-3.5 text-[#C5A059]" />
                              Up to {room.maxGuests} guests
                            </span>
                          </div>

                          <div className="flex flex-wrap gap-1.5 mt-3">
                            {room.perks.map((perk) => (
                              <span
                                key={perk}
                                className="px-2 py-0.5 rounded-md bg-[#FAF8F5] border border-[#E6DDD0] text-[11px] text-[#5A6778]"
                              >
                                {perk}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="pt-3 border-t border-[#F3EFE8] flex items-center justify-between gap-4">
                          <div>
                            {room.originalPrice && (
                              <span className="text-xs text-[#8B95A5] line-through mr-2">
                                {formatPrice(room.originalPrice, currency)}
                              </span>
                            )}
                            <span className="text-lg font-bold text-[#0F2138]">
                              {formatPrice(room.pricePerNight, currency)}
                            </span>
                            <span className="text-xs text-[#5A6778]"> / night</span>
                          </div>

                          <button
                            type="button"
                            onClick={() => setSelectedRoomId(room.id)}
                            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-[#C5A059] text-[#0A1727]'
                                : 'bg-[#0F2138] hover:bg-[#18304F] text-white'
                            }`}
                          >
                            {isSelected ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                Selected
                              </>
                            ) : (
                              'Select Room'
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>

            {/* Amenities & Facilities */}
            <section className="bg-white rounded-3xl border border-[#E6DDD0] p-6 md:p-8 shadow-card">
              <h2 className="text-2xl font-bold text-[#0F2138] mb-5">
                Amenities &amp; Facilities
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {hotel.amenities.map((amenity) => {
                  const Icon = AMENITY_ICONS[amenity] || Sparkles
                  return (
                    <div
                      key={amenity}
                      className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#FAF8F5] border border-[#E6DDD0]/70"
                    >
                      <div className="w-9 h-9 rounded-xl bg-white border border-[#E6DDD0] flex items-center justify-center text-[#C5A059] shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-medium text-[#0F2138]">{amenity}</span>
                    </div>
                  )
                })}
              </div>
            </section>

            {/* Check-in / Check-out & House Rules */}
            <section className="bg-white rounded-3xl border border-[#E6DDD0] p-6 md:p-8 shadow-card space-y-5">
              <h2 className="text-2xl font-bold text-[#0F2138]">
                Check-in, Check-out &amp; Policies
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E6DDD0]">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5A6778]">
                    Check-in
                  </p>
                  <p className="text-lg font-bold text-[#0F2138] mt-1">From {hotel.checkInTime}</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E6DDD0]">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5A6778]">
                    Check-out
                  </p>
                  <p className="text-lg font-bold text-[#0F2138] mt-1">Until {hotel.checkOutTime}</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E6DDD0]">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5A6778]">
                    Cancellation
                  </p>
                  <p className="text-xs font-semibold text-emerald-800 mt-1.5">
                    {hotel.cancellationPolicy}
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5A6778] mb-2.5">
                  House Guidelines
                </h3>
                <ul className="space-y-2">
                  {hotel.houseRules.map((rule) => (
                    <li key={rule} className="flex items-center gap-2 text-sm text-[#4A5568]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" />
                      {rule}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Location Map Placeholder */}
            <section className="bg-white rounded-3xl border border-[#E6DDD0] p-6 md:p-8 shadow-card space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-2xl font-bold text-[#0F2138]">Location &amp; Neighborhood</h2>
                  <p className="text-sm text-[#5A6778] mt-0.5">{hotel.address}</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#FAF8F5] border border-[#E6DDD0] text-xs font-mono text-[#5A6778]">
                  {hotel.coordinatesLabel}
                </span>
              </div>

              {/* Architectural stylized map placeholder */}
              <div className="relative h-64 rounded-2xl overflow-hidden border border-[#E6DDD0] bg-[#F3EFE8]">
                <svg
                  viewBox="0 0 800 320"
                  className="w-full h-full object-cover"
                  aria-label="Neighborhood location map"
                >
                  <rect width="800" height="320" fill="#F3EFE8" />
                  {/* Subtle city grid avenues */}
                  <g stroke="#E2D8C7" strokeWidth="2">
                    <line x1="0" y1="80" x2="800" y2="80" />
                    <line x1="0" y1="165" x2="800" y2="165" />
                    <line x1="0" y1="245" x2="800" y2="245" />
                    <line x1="140" y1="0" x2="140" y2="320" />
                    <line x1="310" y1="0" x2="310" y2="320" />
                    <line x1="500" y1="0" x2="500" y2="320" />
                    <line x1="660" y1="0" x2="660" y2="320" />
                  </g>
                  {/* Park & waterfront blocks */}
                  <rect x="160" y="96" width="130" height="55" rx="12" fill="#DCE4DA" />
                  <path
                    d="M0 285 Q 240 245 480 280 T 800 260 L 800 320 L 0 320 Z"
                    fill="#D5E0EA"
                  />
                  {/* Boulevard highlight */}
                  <path d="M40 215 Q 380 140 760 110" fill="none" stroke="#FFFFFF" strokeWidth="7" />
                  {/* Radar ring around property */}
                  <circle cx="400" cy="155" r="56" fill="#C5A059" opacity="0.14" />
                  <circle cx="400" cy="155" r="24" fill="#0F2138" opacity="0.18" />
                </svg>

                {/* Central Pin Card */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="flex flex-col items-center -translate-y-3">
                    <div className="px-3.5 py-2 rounded-xl bg-[#0F2138] text-white shadow-search flex items-center gap-2 border border-[#C5A059]/60">
                      <MapPin className="w-4 h-4 text-[#C5A059]" />
                      <span className="text-xs font-bold">{hotel.name}</span>
                    </div>
                    <div className="w-3 h-3 bg-[#0F2138] rotate-45 -mt-1.5 border-r border-b border-[#C5A059]/50" />
                  </div>
                </div>

                <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded-lg bg-white/92 backdrop-blur-sm text-[11px] font-medium text-[#0F2138] border border-[#E6DDD0]">
                  {hotel.neighborhood} · {hotel.city}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {hotel.landmarks.map((lm) => (
                  <div
                    key={lm.name}
                    className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#E6DDD0]/80"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#0F2138]">{lm.name}</p>
                      <p className="text-[11px] text-[#5A6778]">{lm.category}</p>
                    </div>
                    <span className="text-xs font-bold text-[#0F2138]">{lm.distance}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Customer Reviews */}
            <section className="bg-white rounded-3xl border border-[#E6DDD0] p-6 md:p-8 shadow-card space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-[#0F2138]">Guest Reviews</h2>
                  <p className="text-sm text-[#5A6778]">
                    Verified impressions from Stayora travelers
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowReviewForm((v) => !v)}
                  className="px-4 py-2 rounded-xl border border-[#D7CBB8] hover:border-[#0F2138] text-xs font-semibold text-[#0F2138] transition-colors cursor-pointer"
                >
                  {showReviewForm ? 'Cancel' : 'Write a Review'}
                </button>
              </div>

              {/* Score Breakdown Bars */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 p-4 rounded-2xl bg-[#FAF8F5] border border-[#E6DDD0]">
                {Object.entries(hotel.ratingBreakdown).map(([label, score]) => (
                  <div key={label} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="capitalize font-medium text-[#5A6778]">{label}</span>
                      <span className="font-bold text-[#0F2138]">{score.toFixed(1)}</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-[#E6DDD0] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#0F2138]"
                        style={{ width: `${(score / 5) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {showReviewForm && (
                <form
                  onSubmit={handleAddReview}
                  className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#DFC896] space-y-3 animate-modal"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      value={revName}
                      onChange={(e) => setRevName(e.target.value)}
                      placeholder="Your name"
                      className="px-3.5 py-2 rounded-xl bg-white border border-[#D7CBB8] text-sm focus:outline-none focus:border-[#0F2138]"
                    />
                    <input
                      type="text"
                      value={revTitle}
                      onChange={(e) => setRevTitle(e.target.value)}
                      placeholder="Review headline"
                      className="px-3.5 py-2 rounded-xl bg-white border border-[#D7CBB8] text-sm focus:outline-none focus:border-[#0F2138]"
                    />
                  </div>
                  <textarea
                    rows={3}
                    required
                    value={revComment}
                    onChange={(e) => setRevComment(e.target.value)}
                    placeholder="Share what stood out during your stay..."
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#D7CBB8] text-sm focus:outline-none focus:border-[#0F2138]"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-[#0F2138] text-white text-xs font-semibold cursor-pointer"
                  >
                    Post Review
                  </button>
                </form>
              )}

              <div className="space-y-4">
                {reviews.map((rev) => (
                  <article
                    key={rev.id}
                    className="p-5 rounded-2xl border border-[#F3EFE8] bg-[#FAF8F5]/55 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <ImageWithFallback
                          src={rev.avatar}
                          alt={rev.guestName}
                          className="w-10 h-10 rounded-full object-cover border border-[#E6DDD0]"
                        />
                        <div>
                          <p className="text-sm font-bold text-[#0F2138]">{rev.guestName}</p>
                          <p className="text-xs text-[#5A6778]">
                            {rev.guestLocation} · {rev.date}
                          </p>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0F2138] text-white text-xs font-bold">
                        <Star className="w-3 h-3 fill-[#C5A059] text-[#C5A059]" />
                        {rev.rating.toFixed(1)}
                      </span>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#0F2138]">{rev.title}</h4>
                      <p className="text-sm text-[#4A5568] mt-1 leading-relaxed">{rev.comment}</p>
                      <p className="text-[11px] font-medium text-[#A8843E] mt-2">
                        Room stayed: {rev.roomStayed}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN: STICKY BOOKING CARD */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="bg-white rounded-3xl border border-[#E6DDD0] shadow-card-hover p-6 space-y-5">
              {/* Price Header */}
              <div className="flex items-end justify-between pb-4 border-b border-[#F3EFE8]">
                <div>
                  {selectedRoom.originalPrice && (
                    <span className="text-xs text-[#8B95A5] line-through block">
                      {formatPrice(selectedRoom.originalPrice, currency)}
                    </span>
                  )}
                  <p className="text-2xl font-bold text-[#0F2138]">
                    {formatPrice(selectedRoom.pricePerNight, currency)}
                    <span className="text-xs font-normal text-[#5A6778]"> / night</span>
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F2138]">
                  <Star className="w-3.5 h-3.5 fill-[#C5A059] text-[#C5A059]" />
                  {hotel.reviewScore.toFixed(1)}
                </span>
              </div>

              {/* Room Type Selector */}
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#5A6778] mb-1.5">
                  Selected Room Type
                </label>
                <select
                  value={selectedRoom.id}
                  onChange={(e) => setSelectedRoomId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D7CBB8] bg-[#FAF8F5] text-sm font-semibold text-[#0F2138] focus:outline-none focus:border-[#0F2138] cursor-pointer"
                >
                  {hotel.rooms.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name} — {formatPrice(r.pricePerNight, currency)}/night
                    </option>
                  ))}
                </select>
              </div>

              {/* Dates */}
              <div className="grid grid-cols-2 gap-2.5">
                <div className="p-3 rounded-xl border border-[#D7CBB8] bg-[#FAF8F5]/60">
                  <label className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[#5A6778]">
                    <Calendar className="w-3 h-3 text-[#C5A059]" />
                    Check-in
                  </label>
                  <input
                    type="date"
                    value={search.checkIn}
                    min={TODAY_ISO}
                    onChange={(e) => {
                      const nextIn = e.target.value
                      setSearch((prev) => ({
                        ...prev,
                        checkIn: nextIn,
                        checkOut:
                          prev.checkOut <= nextIn
                            ? new Date(new Date(nextIn).getTime() + 86400000)
                                .toISOString()
                                .split('T')[0]
                            : prev.checkOut,
                      }))
                    }}
                    className="w-full bg-transparent text-xs font-semibold text-[#0F2138] mt-1 focus:outline-none"
                  />
                </div>
                <div className="p-3 rounded-xl border border-[#D7CBB8] bg-[#FAF8F5]/60">
                  <label className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[#5A6778]">
                    <Calendar className="w-3 h-3 text-[#C5A059]" />
                    Check-out
                  </label>
                  <input
                    type="date"
                    value={search.checkOut}
                    min={search.checkIn}
                    onChange={(e) => setSearch((prev) => ({ ...prev, checkOut: e.target.value }))}
                    className="w-full bg-transparent text-xs font-semibold text-[#0F2138] mt-1 focus:outline-none"
                  />
                </div>
              </div>

              {/* Guests & Rooms */}
              <div className="grid grid-cols-2 gap-2.5">
                <div className="p-3 rounded-xl border border-[#D7CBB8] bg-[#FAF8F5]/60">
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-[#5A6778]">
                    Guests
                  </label>
                  <select
                    value={search.adults + search.children}
                    onChange={(e) =>
                      setSearch((prev) => ({ ...prev, adults: Number(e.target.value), children: 0 }))
                    }
                    className="w-full bg-transparent text-xs font-semibold text-[#0F2138] mt-1 focus:outline-none cursor-pointer"
                  >
                    {[1, 2, 3, 4, 5, 6].map((g) => (
                      <option key={g} value={g}>
                        {g} {g === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="p-3 rounded-xl border border-[#D7CBB8] bg-[#FAF8F5]/60">
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-[#5A6778]">
                    Rooms
                  </label>
                  <select
                    value={search.rooms}
                    onChange={(e) =>
                      setSearch((prev) => ({ ...prev, rooms: Number(e.target.value) }))
                    }
                    className="w-full bg-transparent text-xs font-semibold text-[#0F2138] mt-1 focus:outline-none cursor-pointer"
                  >
                    {[1, 2, 3, 4].map((r) => (
                      <option key={r} value={r}>
                        {r} {r === 1 ? 'Room' : 'Rooms'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Promo Code */}
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-[#C5A059] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Promo (STAYORA25)"
                    className="w-full pl-8 pr-3 py-2 rounded-xl border border-[#D7CBB8] text-xs focus:outline-none focus:border-[#0F2138]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-3.5 py-2 rounded-xl bg-[#F3EFE8] hover:bg-[#E6DDD0] text-xs font-semibold text-[#0F2138] transition-colors cursor-pointer"
                >
                  Apply
                </button>
              </form>

              {/* Price Breakdown */}
              <div className="pt-3 border-t border-[#F3EFE8] space-y-2.5 text-sm">
                <div className="flex items-center justify-between text-[#5A6778]">
                  <span>
                    {formatPrice(selectedRoom.pricePerNight, currency)} × {nights}{' '}
                    {nights === 1 ? 'night' : 'nights'} × {search.rooms}{' '}
                    {search.rooms === 1 ? 'room' : 'rooms'}
                  </span>
                  <span className="font-medium text-[#0F2138]">
                    {formatPrice(baseSubtotal, currency)}
                  </span>
                </div>

                {appliedPromo && (
                  <div className="flex items-center justify-between text-emerald-700">
                    <span>Promo ({appliedPromo.code})</span>
                    <span className="font-semibold">-{formatPrice(discountAmount, currency)}</span>
                  </div>
                )}

                <div className="flex items-center justify-between text-[#5A6778]">
                  <span>Hospitality taxes &amp; fees (12%)</span>
                  <span className="font-medium text-[#0F2138]">
                    {formatPrice(taxesAndFees, currency)}
                  </span>
                </div>

                <div className="pt-3 border-t border-[#E6DDD0] flex items-center justify-between">
                  <span className="text-base font-bold text-[#0F2138]">Total Stay</span>
                  <span className="text-xl font-bold text-[#0F2138]">
                    {formatPrice(totalAmount, currency)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setConfirmedRef(null)
                  setBookingModalOpen(true)
                }}
                className="w-full py-3.5 rounded-xl bg-[#0F2138] hover:bg-[#18304F] text-white font-semibold text-sm transition-colors shadow-sm cursor-pointer"
              >
                Reserve Now
              </button>

              <p className="text-[11px] text-center text-[#5A6778] flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
                {hotel.cancellationPolicy}
              </p>
            </div>
          </aside>
        </div>
      </div>

      {/* LIGHTBOX GALLERY MODAL */}
      {lightboxIdx !== null && (
        <div className="fixed inset-0 z-50 bg-[#0A1727]/95 backdrop-blur-md flex flex-col items-center justify-center p-4">
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close gallery"
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="relative max-w-5xl w-full flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() =>
                setLightboxIdx((i) =>
                  i === null ? 0 : (i - 1 + hotel.images.length) % hotel.images.length
                )
              }
              aria-label="Previous image"
              className="w-11 h-11 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25 shrink-0 cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <ImageWithFallback
              src={hotel.images[lightboxIdx]}
              alt={`${hotel.name} photo ${lightboxIdx + 1}`}
              className="max-h-[78vh] w-full object-contain rounded-2xl"
            />

            <button
              type="button"
              onClick={() =>
                setLightboxIdx((i) => (i === null ? 0 : (i + 1) % hotel.images.length))
              }
              aria-label="Next image"
              className="w-11 h-11 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25 shrink-0 cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          <p className="text-xs text-white/75 mt-4">
            {lightboxIdx + 1} / {hotel.images.length} · {hotel.name}
          </p>
        </div>
      )}

      {/* BOOKING CONFIRMATION MODAL */}
      {bookingModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#0A1727]/65 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-7 border border-[#E6DDD0] shadow-search relative animate-modal">
            <button
              type="button"
              onClick={() => setBookingModalOpen(false)}
              aria-label="Close booking modal"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#FAF8F5] flex items-center justify-center text-[#5A6778] hover:text-[#0F2138] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {confirmedRef ? (
              <div className="text-center py-4 space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#FAF8F5] border border-[#DFC896] text-xs font-bold text-[#0F2138]">
                  Booking Reference: {confirmedRef}
                </span>
                <h3 className="text-2xl font-bold text-[#0F2138]">Your Stay is Confirmed</h3>
                <p className="text-sm text-[#5A6778] leading-relaxed">
                  We’ve reserved <span className="font-semibold text-[#0F2138]">{selectedRoom.name}</span>{' '}
                  at <span className="font-semibold text-[#0F2138]">{hotel.name}</span> from{' '}
                  {formatDisplayDate(search.checkIn)} to {formatDisplayDate(search.checkOut)}.
                </p>
                <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E6DDD0] text-left text-xs space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-[#5A6778]">Guest</span>
                    <span className="font-semibold text-[#0F2138]">{guestName || 'Valued Guest'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#5A6778]">Duration &amp; Rooms</span>
                    <span className="font-semibold text-[#0F2138]">
                      {nights} {nights === 1 ? 'night' : 'nights'} · {search.rooms}{' '}
                      {search.rooms === 1 ? 'room' : 'rooms'}
                    </span>
                  </div>
                  <div className="flex justify-between pt-1.5 border-t border-[#E6DDD0]">
                    <span className="font-bold text-[#0F2138]">Total Paid / Reserved</span>
                    <span className="font-bold text-[#0F2138]">
                      {formatPrice(totalAmount, currency)}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setBookingModalOpen(false)}
                  className="w-full py-3 rounded-xl bg-[#0F2138] text-white text-sm font-semibold cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleConfirmBooking} className="space-y-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#A8843E]">
                    Complete Reservation
                  </p>
                  <h2 className="text-xl font-bold text-[#0F2138] mt-1">{hotel.name}</h2>
                  <p className="text-xs text-[#5A6778] mt-0.5">
                    {selectedRoom.name} · {formatDisplayDate(search.checkIn)} →{' '}
                    {formatDisplayDate(search.checkOut)} ({nights}{' '}
                    {nights === 1 ? 'night' : 'nights'})
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#5A6778] mb-1">
                    Primary Guest Name
                  </label>
                  <input
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Full name as on ID"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#D7CBB8] text-sm focus:outline-none focus:border-[#0F2138]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#5A6778] mb-1">
                    Confirmation Email
                  </label>
                  <input
                    type="email"
                    required
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    placeholder="guest@example.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#D7CBB8] text-sm focus:outline-none focus:border-[#0F2138]"
                  />
                </div>

                <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E6DDD0] flex items-center justify-between">
                  <div>
                    <p className="text-xs text-[#5A6778]">Total Reservation Amount</p>
                    <p className="text-xs text-emerald-700 font-medium">
                      Free cancellation before arrival
                    </p>
                  </div>
                  <p className="text-xl font-bold text-[#0F2138]">
                    {formatPrice(totalAmount, currency)}
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#0F2138] hover:bg-[#18304F] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Confirm Reservation
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
