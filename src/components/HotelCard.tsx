import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Heart, MapPin, Sparkles, Star } from 'lucide-react'
import type { Hotel } from '../types/hotel'
import { useStayora } from '../context/StayoraContext'
import { formatPrice } from '../utils/formatters'
import { ImageWithFallback } from './ImageWithFallback'

interface HotelCardProps {
  hotel: Hotel
  viewMode?: 'grid' | 'list'
}

export const HotelCard: React.FC<HotelCardProps> = ({ hotel, viewMode = 'grid' }) => {
  const { isFavorite, toggleFavorite, currency } = useStayora()
  const favored = isFavorite(hotel.id)

  const availabilityStyles =
    hotel.availability === 'Last Rooms'
      ? 'bg-amber-50 text-amber-800 border-amber-200'
      : hotel.availability === 'Limited'
        ? 'bg-[#FAF8F5] text-[#0F2138] border-[#DFC896]'
        : 'bg-emerald-50 text-emerald-800 border-emerald-200'

  const availabilityText =
    hotel.availability === 'Last Rooms'
      ? `Only ${hotel.roomsRemaining} rooms left`
      : hotel.availability === 'Limited'
        ? `${hotel.roomsRemaining} rooms available`
        : 'Available for your dates'

  if (viewMode === 'list') {
    return (
      <article className="group bg-white rounded-2xl border border-[#E6DDD0]/80 shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden flex flex-col md:flex-row">
        <div className="relative md:w-80 lg:w-96 shrink-0 overflow-hidden aspect-[4/3] md:aspect-auto">
          <Link to={`/hotels/${hotel.id}`} className="block w-full h-full">
            <ImageWithFallback
              src={hotel.images[0]}
              alt={hotel.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </Link>
          <button
            type="button"
            onClick={() => toggleFavorite(hotel.id, hotel.name)}
            aria-label={favored ? 'Remove from favorites' : 'Save to favorites'}
            className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/92 backdrop-blur-sm flex items-center justify-center shadow-sm hover:scale-105 transition-transform cursor-pointer"
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                favored ? 'fill-[#C5A059] text-[#C5A059]' : 'text-[#0F2138]'
              }`}
            />
          </button>
          {hotel.badge && (
            <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#0F2138]/88 backdrop-blur-sm text-white text-[11px] font-medium">
              <Sparkles className="w-3 h-3 text-[#C5A059]" />
              {hotel.badge}
            </span>
          )}
        </div>

        <div className="flex-1 p-5 md:p-6 flex flex-col justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#A8843E]">
                  {hotel.propertyType}
                </span>
                <span className="text-[#D7CBB8]">•</span>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: hotel.starRating }).map((_, idx) => (
                    <Star key={idx} className="w-3 h-3 fill-[#C5A059] text-[#C5A059]" />
                  ))}
                </div>
              </div>
              <span
                className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full border ${availabilityStyles}`}
              >
                {availabilityText}
              </span>
            </div>

            <Link to={`/hotels/${hotel.id}`} className="block group-hover:text-[#18304F]">
              <h3 className="text-xl font-bold text-[#0F2138] mb-1">{hotel.name}</h3>
            </Link>

            <p className="inline-flex items-center gap-1.5 text-sm text-[#5A6778] mb-3">
              <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
              {hotel.neighborhood}, {hotel.city}
            </p>

            <p className="text-sm text-[#4A5568] leading-relaxed line-clamp-2 mb-4">
              {hotel.shortDescription}
            </p>

            <div className="flex flex-wrap gap-1.5">
              {hotel.amenities.slice(0, 5).map((amenity) => (
                <span
                  key={amenity}
                  className="px-2.5 py-1 rounded-lg bg-[#FAF8F5] border border-[#E6DDD0]/80 text-xs font-medium text-[#0F2138]/85"
                >
                  {amenity}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-[#F3EFE8] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span className="px-2.5 py-1 rounded-lg bg-[#0F2138] text-white text-xs font-bold">
                {hotel.reviewScore.toFixed(1)}
              </span>
              <div className="text-xs">
                <p className="font-semibold text-[#0F2138]">Exceptional</p>
                <p className="text-[#5A6778]">{hotel.reviewCount} verified reviews</p>
              </div>
            </div>

            <div className="flex items-center gap-5 ml-auto">
              <div className="text-right">
                {hotel.originalPrice && (
                  <p className="text-xs text-[#8B95A5] line-through">
                    {formatPrice(hotel.originalPrice, currency)}
                  </p>
                )}
                <p className="text-xl font-bold text-[#0F2138]">
                  {formatPrice(hotel.pricePerNight, currency)}
                  <span className="text-xs font-normal text-[#5A6778]"> / night</span>
                </p>
              </div>
              <Link
                to={`/hotels/${hotel.id}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F2138] hover:bg-[#18304F] text-white text-sm font-semibold transition-colors"
              >
                View Details
                <ArrowRight className="w-4 h-4 text-[#C5A059]" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article className="group bg-white rounded-2xl border border-[#E6DDD0]/80 shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden flex flex-col">
      <div className="relative aspect-[16/11] overflow-hidden">
        <Link to={`/hotels/${hotel.id}`} className="block w-full h-full">
          <ImageWithFallback
            src={hotel.images[0]}
            alt={hotel.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </Link>
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0A1727]/55 to-transparent pointer-events-none" />

        {hotel.badge && (
          <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#0F2138]/88 backdrop-blur-sm text-white text-[11px] font-medium">
            <Sparkles className="w-3 h-3 text-[#C5A059]" />
            {hotel.badge}
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleFavorite(hotel.id, hotel.name)}
          aria-label={favored ? 'Remove from favorites' : 'Save to favorites'}
          className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/92 backdrop-blur-sm flex items-center justify-center shadow-sm hover:scale-105 transition-transform cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              favored ? 'fill-[#C5A059] text-[#C5A059]' : 'text-[#0F2138]'
            }`}
          />
        </button>

        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-white">
          <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-white/20 backdrop-blur-md">
            {hotel.propertyType}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold">
            <Star className="w-3.5 h-3.5 fill-[#C5A059] text-[#C5A059]" />
            {hotel.reviewScore.toFixed(1)}
            <span className="text-white/80 font-normal">({hotel.reviewCount})</span>
          </span>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: hotel.starRating }).map((_, idx) => (
                <Star key={idx} className="w-3 h-3 fill-[#C5A059] text-[#C5A059]" />
              ))}
              <span className="ml-1.5 text-[11px] font-medium text-[#5A6778]">
                {hotel.starRating}-Star Stay
              </span>
            </div>
            <span
              className={`text-[10.5px] font-medium px-2 py-0.5 rounded-full border ${availabilityStyles}`}
            >
              {availabilityText}
            </span>
          </div>

          <Link to={`/hotels/${hotel.id}`} className="block">
            <h3 className="text-lg font-bold text-[#0F2138] group-hover:text-[#18304F] transition-colors line-clamp-1">
              {hotel.name}
            </h3>
          </Link>

          <p className="inline-flex items-center gap-1 text-xs text-[#5A6778] mt-0.5 mb-3">
            <MapPin className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
            <span className="truncate">
              {hotel.neighborhood}, {hotel.city}
            </span>
          </p>

          <div className="flex flex-wrap gap-1.5">
            {hotel.amenities.slice(0, 3).map((amenity) => (
              <span
                key={amenity}
                className="px-2 py-0.5 rounded-md bg-[#FAF8F5] border border-[#E6DDD0]/80 text-[11px] font-medium text-[#0F2138]/80"
              >
                {amenity}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-3.5 border-t border-[#F3EFE8] flex items-end justify-between gap-3">
          <div>
            {hotel.originalPrice && (
              <span className="block text-[11px] text-[#8B95A5] line-through">
                {formatPrice(hotel.originalPrice, currency)}
              </span>
            )}
            <p className="text-lg font-bold text-[#0F2138] leading-tight">
              {formatPrice(hotel.pricePerNight, currency)}
              <span className="text-xs font-normal text-[#5A6778]"> / night</span>
            </p>
          </div>

          <Link
            to={`/hotels/${hotel.id}`}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0F2138] hover:bg-[#18304F] text-white text-xs font-semibold transition-colors shrink-0"
          >
            View Details
            <ArrowRight className="w-3.5 h-3.5 text-[#C5A059]" />
          </Link>
        </div>
      </div>
    </article>
  )
}
