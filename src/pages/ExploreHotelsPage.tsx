import React, { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  ArrowUpDown,
  LayoutGrid,
  List,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Star,
  X,
} from 'lucide-react'
import { ALL_AMENITIES, HOTELS } from '../data/hotels'
import { DESTINATIONS } from '../data/destinations'
import type { PropertyType } from '../types/hotel'
import { useStayora } from '../context/StayoraContext'
import { formatPrice } from '../utils/formatters'
import { SearchBar } from '../components/SearchBar'
import { HotelCard } from '../components/HotelCard'

type SortOption = 'popular' | 'price-asc' | 'price-desc' | 'rating'

const PROPERTY_TYPES: PropertyType[] = [
  'Luxury Hotel',
  'Heritage Palace',
  'Boutique Resort',
  'Mountain Lodge',
  'Beachfront Villa',
]

export const ExploreHotelsPage: React.FC = () => {
  const { search, setSearch, currency } = useStayora()
  const [searchParams, setSearchParams] = useSearchParams()

  const [destinationQuery, setDestinationQuery] = useState(
    searchParams.get('destination') || search.destination || ''
  )
  const [maxPrice, setMaxPrice] = useState<number>(30000)
  const [selectedStars, setSelectedStars] = useState<number[]>([])
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([])
  const [selectedTypes, setSelectedTypes] = useState<PropertyType[]>([])
  const [sortBy, setSortBy] = useState<SortOption>('popular')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  useEffect(() => {
    const paramDest = searchParams.get('destination') || ''
    if (paramDest) {
      setDestinationQuery(paramDest)
      setSearch((prev) => ({ ...prev, destination: paramDest }))
    }
  }, [searchParams, setSearch])

  const toggleStar = (star: number) => {
    setSelectedStars((prev) =>
      prev.includes(star) ? prev.filter((s) => s !== star) : [...prev, star]
    )
  }

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity) ? prev.filter((a) => a !== amenity) : [...prev, amenity]
    )
  }

  const toggleType = (type: PropertyType) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    )
  }

  const resetAllFilters = () => {
    setDestinationQuery('')
    setSearch((prev) => ({ ...prev, destination: '' }))
    setSearchParams({})
    setMaxPrice(30000)
    setSelectedStars([])
    setSelectedAmenities([])
    setSelectedTypes([])
    setSortBy('popular')
  }

  const activeFilterCount =
    (destinationQuery.trim() ? 1 : 0) +
    (maxPrice < 30000 ? 1 : 0) +
    selectedStars.length +
    selectedAmenities.length +
    selectedTypes.length

  const filteredHotels = useMemo(() => {
    const q = destinationQuery.trim().toLowerCase()

    const list = HOTELS.filter((hotel) => {
      if (q) {
        const matchesText =
          hotel.city.toLowerCase().includes(q) ||
          hotel.neighborhood.toLowerCase().includes(q) ||
          hotel.name.toLowerCase().includes(q)
        if (!matchesText) return false
      }

      if (hotel.pricePerNight > maxPrice) return false

      if (selectedStars.length > 0 && !selectedStars.includes(hotel.starRating)) {
        return false
      }

      if (selectedTypes.length > 0 && !selectedTypes.includes(hotel.propertyType)) {
        return false
      }

      if (
        selectedAmenities.length > 0 &&
        !selectedAmenities.every((a) => hotel.amenities.includes(a))
      ) {
        return false
      }

      return true
    })

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.pricePerNight - b.pricePerNight
      if (sortBy === 'price-desc') return b.pricePerNight - a.pricePerNight
      if (sortBy === 'rating') return b.reviewScore - a.reviewScore
      return b.popularityScore - a.popularityScore
    })
  }, [destinationQuery, maxPrice, selectedStars, selectedTypes, selectedAmenities, sortBy])

  const FilterPanel = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-[#0F2138] flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-[#C5A059]" />
          Filter Stays
        </h2>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={resetAllFilters}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#A8843E] hover:text-[#0F2138] cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            Reset ({activeFilterCount})
          </button>
        )}
      </div>

      {/* Destination search */}
      <div className="space-y-2.5 pt-4 border-t border-[#F3EFE8]">
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#5A6778]">
          Search by Destination
        </label>
        <div className="relative">
          <Search className="w-4 h-4 text-[#C5A059] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={destinationQuery}
            onChange={(e) => {
              const val = e.target.value
              setDestinationQuery(val)
              setSearch((prev) => ({ ...prev, destination: val }))
            }}
            placeholder="City or hotel name..."
            className="w-full pl-9 pr-8 py-2 rounded-xl border border-[#D7CBB8] text-sm focus:outline-none focus:border-[#0F2138]"
          />
          {destinationQuery && (
            <button
              type="button"
              onClick={() => {
                setDestinationQuery('')
                setSearch((prev) => ({ ...prev, destination: '' }))
              }}
              aria-label="Clear destination filter"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8B95A5] hover:text-[#0F2138]"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {DESTINATIONS.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => {
                const next = destinationQuery.toLowerCase() === d.city.toLowerCase() ? '' : d.city
                setDestinationQuery(next)
                setSearch((prev) => ({ ...prev, destination: next }))
              }}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer ${
                destinationQuery.toLowerCase() === d.city.toLowerCase()
                  ? 'bg-[#0F2138] text-white border-[#0F2138]'
                  : 'bg-[#FAF8F5] text-[#5A6778] border-[#E6DDD0] hover:border-[#0F2138]'
              }`}
            >
              {d.city}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="space-y-3 pt-4 border-t border-[#F3EFE8]">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#5A6778]">
            Max Price / Night
          </span>
          <span className="text-xs font-bold text-[#0F2138]">
            {maxPrice >= 30000 ? 'Any' : formatPrice(maxPrice, currency)}
          </span>
        </div>
        <input
          type="range"
          min={7000}
          max={30000}
          step={1000}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          aria-label="Maximum price per night"
          className="w-full accent-[#0F2138] cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-[#8B95A5]">
          <span>{formatPrice(7000, currency)}</span>
          <span>{formatPrice(30000, currency)}+</span>
        </div>
      </div>

      {/* Star Rating */}
      <div className="space-y-2.5 pt-4 border-t border-[#F3EFE8]">
        <span className="block text-xs font-semibold uppercase tracking-wider text-[#5A6778]">
          Star Rating
        </span>
        <div className="flex flex-wrap gap-2">
          {[5, 4, 3].map((star) => {
            const active = selectedStars.includes(star)
            return (
              <button
                key={star}
                type="button"
                onClick={() => toggleStar(star)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0F2138] text-white border-[#0F2138]'
                    : 'bg-[#FAF8F5] text-[#0F2138] border-[#E6DDD0] hover:border-[#0F2138]'
                }`}
              >
                <Star className="w-3.5 h-3.5 fill-[#C5A059] text-[#C5A059]" />
                {star} Star
              </button>
            )
          })}
        </div>
      </div>

      {/* Property Type */}
      <div className="space-y-2.5 pt-4 border-t border-[#F3EFE8]">
        <span className="block text-xs font-semibold uppercase tracking-wider text-[#5A6778]">
          Property Type
        </span>
        <div className="space-y-2">
          {PROPERTY_TYPES.map((type) => {
            const checked = selectedTypes.includes(type)
            return (
              <label key={type} className="flex items-center gap-2.5 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleType(type)}
                  className="w-4 h-4 rounded border-[#D7CBB8] accent-[#0F2138] cursor-pointer"
                />
                <span className="text-sm text-[#0F2138]/90 group-hover:text-[#0F2138]">{type}</span>
              </label>
            )
          })}
        </div>
      </div>

      {/* Amenities */}
      <div className="space-y-2.5 pt-4 border-t border-[#F3EFE8]">
        <span className="block text-xs font-semibold uppercase tracking-wider text-[#5A6778]">
          Amenities
        </span>
        <div className="space-y-2">
          {ALL_AMENITIES.map((amenity) => {
            const checked = selectedAmenities.includes(amenity)
            return (
              <label key={amenity} className="flex items-center gap-2.5 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleAmenity(amenity)}
                  className="w-4 h-4 rounded border-[#D7CBB8] accent-[#0F2138] cursor-pointer"
                />
                <span className="text-sm text-[#0F2138]/90 group-hover:text-[#0F2138]">
                  {amenity}
                </span>
              </label>
            )
          })}
        </div>
      </div>
    </div>
  )

  return (
    <div className="pt-22 pb-20 bg-[#FAF8F5] min-h-screen">
      {/* Top Search Header */}
      <div className="bg-[#0F2138] pt-8 pb-10 px-4 sm:px-6 lg:px-8 border-b border-[#1E3A5F]">
        <div className="max-w-7xl mx-auto space-y-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
              Explore Verified Collection
            </p>
            <h1 className="text-2xl md:text-3xl font-bold text-white mt-1">
              {destinationQuery.trim()
                ? `Curated Stays in ${destinationQuery}`
                : 'Explore Luxury Hotels & Resorts'}
            </h1>
          </div>
          <SearchBar
            variant="compact"
            onSearchSubmit={() => {
              setDestinationQuery(search.destination)
            }}
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 bg-white rounded-2xl border border-[#E6DDD0] p-6 shadow-card sticky top-24">
            {FilterPanel}
          </aside>

          {/* Results Column */}
          <div className="lg:col-span-9 space-y-6">
            {/* Toolbar */}
            <div className="bg-white rounded-2xl border border-[#E6DDD0] p-4 shadow-xs flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(true)}
                  className="lg:hidden inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#D7CBB8] text-xs font-semibold text-[#0F2138]"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 text-[#C5A059]" />
                  Filters
                  {activeFilterCount > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full bg-[#0F2138] text-white text-[10px]">
                      {activeFilterCount}
                    </span>
                  )}
                </button>
                <p className="text-sm text-[#5A6778]">
                  Showing <span className="font-bold text-[#0F2138]">{filteredHotels.length}</span>{' '}
                  {filteredHotels.length === 1 ? 'property' : 'properties'}
                </p>
              </div>

              <div className="flex items-center gap-3 ml-auto">
                <div className="flex items-center gap-2">
                  <ArrowUpDown className="w-3.5 h-3.5 text-[#C5A059]" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    aria-label="Sort hotels"
                    className="text-xs sm:text-sm font-medium text-[#0F2138] bg-[#FAF8F5] border border-[#E6DDD0] rounded-xl px-3 py-2 focus:outline-none focus:border-[#0F2138] cursor-pointer"
                  >
                    <option value="popular">Sort: Popularity</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating">Guest Rating</option>
                  </select>
                </div>

                {/* Grid / List View Switcher */}
                <div className="hidden sm:flex items-center bg-[#FAF8F5] border border-[#E6DDD0] rounded-xl p-1">
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    aria-label="Grid view"
                    className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                      viewMode === 'grid'
                        ? 'bg-[#0F2138] text-white'
                        : 'text-[#5A6778] hover:text-[#0F2138]'
                    }`}
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    aria-label="List view"
                    className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                      viewMode === 'list'
                        ? 'bg-[#0F2138] text-white'
                        : 'text-[#5A6778] hover:text-[#0F2138]'
                    }`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Hotel Cards */}
            {filteredHotels.length === 0 ? (
              <div className="bg-white rounded-3xl border border-[#E6DDD0] p-12 text-center shadow-card space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#FAF8F5] border border-[#E6DDD0] flex items-center justify-center mx-auto text-[#C5A059]">
                  <Search className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-bold text-[#0F2138]">
                  No properties match your current filters
                </h2>
                <p className="text-sm text-[#5A6778] max-w-md mx-auto">
                  Try widening your maximum nightly rate, clearing amenity filters, or exploring all
                  destinations across India.
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F2138] text-white text-sm font-semibold cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4 text-[#C5A059]" />
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 md:grid-cols-2 gap-6'
                    : 'flex flex-col gap-5'
                }
              >
                {filteredHotels.map((hotel) => (
                  <HotelCard key={hotel.id} hotel={hotel} viewMode={viewMode} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 bg-[#0A1727]/60 backdrop-blur-sm lg:hidden flex justify-end">
          <div className="bg-white w-full max-w-sm h-full overflow-y-auto p-6 shadow-search animate-modal">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-bold text-[#0F2138]">Refine Search</span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="p-2 rounded-full bg-[#FAF8F5] text-[#0F2138]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {FilterPanel}
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-6 w-full py-3 rounded-xl bg-[#0F2138] text-white text-sm font-semibold"
            >
              Show {filteredHotels.length} Properties
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
