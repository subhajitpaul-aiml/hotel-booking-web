import React from 'react'
import { Link } from 'react-router-dom'
import { CalendarCheck, Heart, MapPin, Trash2, X } from 'lucide-react'
import { useStayora } from '../context/StayoraContext'
import { HOTELS } from '../data/hotels'
import { formatDisplayDate, formatPrice } from '../utils/formatters'
import { ImageWithFallback } from './ImageWithFallback'

export const SavedTripsModal: React.FC = () => {
  const {
    activeModal,
    setActiveModal,
    favorites,
    toggleFavorite,
    bookings,
    currency,
  } = useStayora()

  if (activeModal !== 'favorites' && activeModal !== 'bookings') return null

  const isFav = activeModal === 'favorites'
  const savedHotels = HOTELS.filter((h) => favorites.includes(h.id))

  return (
    <div className="fixed inset-0 z-50 bg-[#0A1727]/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[84vh] flex flex-col border border-[#E6DDD0] shadow-search animate-modal overflow-hidden">
        <div className="px-6 py-5 border-b border-[#F3EFE8] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {isFav ? (
              <Heart className="w-5 h-5 text-[#C5A059] fill-[#C5A059]" />
            ) : (
              <CalendarCheck className="w-5 h-5 text-[#C5A059]" />
            )}
            <h2 className="text-xl font-bold text-[#0F2138]">
              {isFav ? `Saved Stays (${savedHotels.length})` : `Confirmed Trips (${bookings.length})`}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setActiveModal(null)}
            aria-label="Close"
            className="w-9 h-9 rounded-full bg-[#FAF8F5] flex items-center justify-center text-[#5A6778] hover:text-[#0F2138] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4">
          {isFav ? (
            savedHotels.length === 0 ? (
              <div className="text-center py-10 space-y-3">
                <p className="text-sm text-[#5A6778]">
                  You haven’t saved any properties yet. Tap the heart icon on any hotel to keep it
                  here.
                </p>
                <Link
                  to="/explore"
                  onClick={() => setActiveModal(null)}
                  className="inline-block px-5 py-2.5 rounded-xl bg-[#0F2138] text-white text-sm font-semibold"
                >
                  Explore Hotels
                </Link>
              </div>
            ) : (
              savedHotels.map((hotel) => (
                <div
                  key={hotel.id}
                  className="flex flex-col sm:flex-row gap-4 p-3.5 rounded-2xl border border-[#E6DDD0] bg-[#FAF8F5]/60"
                >
                  <ImageWithFallback
                    src={hotel.images[0]}
                    alt={hotel.name}
                    className="w-full sm:w-32 h-24 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          to={`/hotels/${hotel.id}`}
                          onClick={() => setActiveModal(null)}
                          className="font-bold text-[#0F2138] hover:underline truncate"
                        >
                          {hotel.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => toggleFavorite(hotel.id, hotel.name)}
                          className="text-[#8B95A5] hover:text-rose-600 p-1 cursor-pointer"
                          title="Remove from saved"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-[#5A6778] inline-flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-[#C5A059]" />
                        {hotel.city} · {hotel.propertyType}
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-sm font-bold text-[#0F2138]">
                        {formatPrice(hotel.pricePerNight, currency)}{' '}
                        <span className="text-xs font-normal text-[#5A6778]">/ night</span>
                      </span>
                      <Link
                        to={`/hotels/${hotel.id}`}
                        onClick={() => setActiveModal(null)}
                        className="text-xs font-semibold px-3.5 py-1.5 rounded-lg bg-[#0F2138] text-white"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))
            )
          ) : bookings.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-sm text-[#5A6778]">No upcoming reservations yet.</p>
            </div>
          ) : (
            bookings.map((booking) => (
              <div
                key={booking.id}
                className="flex flex-col sm:flex-row gap-4 p-4 rounded-2xl border border-[#E6DDD0] bg-[#FAF8F5]"
              >
                <ImageWithFallback
                  src={booking.hotelImage}
                  alt={booking.hotelName}
                  className="w-full sm:w-32 h-24 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                      {booking.status} · {booking.id}
                    </span>
                    <span className="text-sm font-bold text-[#0F2138]">
                      {formatPrice(booking.totalPrice, currency)}
                    </span>
                  </div>
                  <Link
                    to={`/hotels/${booking.hotelId}`}
                    onClick={() => setActiveModal(null)}
                    className="block font-bold text-[#0F2138] hover:underline"
                  >
                    {booking.hotelName} ({booking.hotelCity})
                  </Link>
                  <p className="text-xs text-[#5A6778]">
                    {booking.roomName} · {booking.rooms} room(s) · {booking.guests} guest(s)
                  </p>
                  <p className="text-xs font-medium text-[#0F2138]">
                    {formatDisplayDate(booking.checkIn)} → {formatDisplayDate(booking.checkOut)} (
                    {booking.nights} {booking.nights === 1 ? 'night' : 'nights'})
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
