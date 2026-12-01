import React, { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BedDouble, Calendar, ChevronDown, MapPin, Minus, Plus, Search, Users, X } from 'lucide-react'
import { useStayora } from '../context/StayoraContext'
import { DESTINATIONS } from '../data/destinations'
import { TODAY_ISO } from '../utils/formatters'

interface SearchBarProps {
  variant?: 'hero' | 'compact'
  onSearchSubmit?: () => void
}

export const SearchBar: React.FC<SearchBarProps> = ({ variant = 'hero', onSearchSubmit }) => {
  const { search, setSearch } = useStayora()
  const navigate = useNavigate()

  const [destOpen, setDestOpen] = useState(false)
  const [guestOpen, setGuestOpen] = useState(false)
  const destRef = useRef<HTMLDivElement>(null)
  const guestRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (destRef.current && !destRef.current.contains(e.target as Node)) {
        setDestOpen(false)
      }
      if (guestRef.current && !guestRef.current.contains(e.target as Node)) {
        setGuestOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const filteredDestinations = DESTINATIONS.filter((d) =>
    d.city.toLowerCase().includes(search.destination.toLowerCase()) ||
    d.state.toLowerCase().includes(search.destination.toLowerCase())
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setDestOpen(false)
    setGuestOpen(false)
    if (onSearchSubmit) {
      onSearchSubmit()
    } else {
      const params = new URLSearchParams()
      if (search.destination.trim()) {
        params.set('destination', search.destination.trim())
      }
      navigate(`/explore${params.toString() ? `?${params.toString()}` : ''}`)
    }
  }

  const totalGuests = search.adults + search.children
  const isHero = variant === 'hero'

  return (
    <form
      onSubmit={handleSubmit}
      className={`w-full bg-white rounded-2xl border border-[#E6DDD0]/90 ${
        isHero ? 'shadow-search p-2.5 md:p-3' : 'shadow-card p-2 md:p-2.5'
      }`}
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-2 items-stretch">
        {/* Destination */}
        <div ref={destRef} className="relative md:col-span-3">
          <div
            onClick={() => setDestOpen(true)}
            className="h-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-[#FAF8F5] transition-colors cursor-text border border-transparent focus-within:border-[#C5A059]/60 focus-within:bg-[#FAF8F5]"
          >
            <MapPin className="w-4 h-4 text-[#C5A059] shrink-0" />
            <div className="flex-1 min-w-0">
              <label
                htmlFor={`dest-input-${variant}`}
                className="block text-[11px] font-semibold uppercase tracking-wider text-[#5A6778]"
              >
                Destination
              </label>
              <input
                id={`dest-input-${variant}`}
                type="text"
                value={search.destination}
                onFocus={() => setDestOpen(true)}
                onChange={(e) => {
                  setSearch((prev) => ({ ...prev, destination: e.target.value }))
                  setDestOpen(true)
                }}
                placeholder="Where are you going?"
                className="w-full bg-transparent text-sm font-medium text-[#0F2138] placeholder:text-[#8B95A5] focus:outline-none truncate"
              />
            </div>
            {search.destination && (
              <button
                type="button"
                aria-label="Clear destination"
                onClick={(e) => {
                  e.stopPropagation()
                  setSearch((prev) => ({ ...prev, destination: '' }))
                }}
                className="p-1 rounded-full text-[#8B95A5] hover:text-[#0F2138] hover:bg-[#E6DDD0]/50"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {destOpen && (
            <div className="absolute left-0 top-[calc(100%+8px)] w-full md:w-80 bg-white rounded-2xl border border-[#E6DDD0] shadow-card-hover z-40 p-2 animate-modal">
              <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#5A6778]">
                Popular Destinations
              </div>
              <div className="max-h-64 overflow-y-auto divide-y divide-[#F3EFE8]">
                <button
                  type="button"
                  onClick={() => {
                    setSearch((prev) => ({ ...prev, destination: '' }))
                    setDestOpen(false)
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 text-left rounded-xl hover:bg-[#FAF8F5] transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#F3EFE8] flex items-center justify-center text-[#0F2138]">
                    <Search className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#0F2138]">All Destinations</p>
                    <p className="text-xs text-[#5A6778]">Explore our complete India collection</p>
                  </div>
                </button>
                {filteredDestinations.map((dest) => (
                  <button
                    key={dest.id}
                    type="button"
                    onClick={() => {
                      setSearch((prev) => ({ ...prev, destination: dest.city }))
                      setDestOpen(false)
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2.5 text-left rounded-xl hover:bg-[#FAF8F5] transition-colors"
                  >
                    <img
                      src={dest.image}
                      alt={dest.city}
                      className="w-9 h-9 rounded-lg object-cover shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#0F2138] truncate">{dest.city}</p>
                      <p className="text-xs text-[#5A6778] truncate">
                        {dest.state} · {dest.propertyCount} stays
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Check-in */}
        <div className="md:col-span-2 md:border-l md:border-[#F0EAE0]">
          <div className="h-full flex items-center gap-2.5 px-4 py-3 rounded-xl hover:bg-[#FAF8F5] transition-colors">
            <Calendar className="w-4 h-4 text-[#C5A059] shrink-0" />
            <div className="flex-1 min-w-0">
              <label
                htmlFor={`checkin-${variant}`}
                className="block text-[11px] font-semibold uppercase tracking-wider text-[#5A6778]"
              >
                Check-in
              </label>
              <input
                id={`checkin-${variant}`}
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
                        ? new Date(new Date(nextIn).getTime() + 86400000).toISOString().split('T')[0]
                        : prev.checkOut,
                  }))
                }}
                className="w-full bg-transparent text-sm font-medium text-[#0F2138] focus:outline-none cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Check-out */}
        <div className="md:col-span-2 md:border-l md:border-[#F0EAE0]">
          <div className="h-full flex items-center gap-2.5 px-4 py-3 rounded-xl hover:bg-[#FAF8F5] transition-colors">
            <Calendar className="w-4 h-4 text-[#C5A059] shrink-0" />
            <div className="flex-1 min-w-0">
              <label
                htmlFor={`checkout-${variant}`}
                className="block text-[11px] font-semibold uppercase tracking-wider text-[#5A6778]"
              >
                Check-out
              </label>
              <input
                id={`checkout-${variant}`}
                type="date"
                value={search.checkOut}
                min={search.checkIn}
                onChange={(e) => setSearch((prev) => ({ ...prev, checkOut: e.target.value }))}
                className="w-full bg-transparent text-sm font-medium text-[#0F2138] focus:outline-none cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Guests & Rooms */}
        <div ref={guestRef} className="relative md:col-span-3 md:border-l md:border-[#F0EAE0]">
          <button
            type="button"
            onClick={() => setGuestOpen((o) => !o)}
            className="w-full h-full flex items-center justify-between gap-2 px-4 py-3 rounded-xl hover:bg-[#FAF8F5] transition-colors text-left"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <Users className="w-4 h-4 text-[#C5A059] shrink-0" />
              <div className="min-w-0">
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#5A6778]">
                  Guests &amp; Rooms
                </span>
                <span className="block text-sm font-medium text-[#0F2138] truncate">
                  {totalGuests} {totalGuests === 1 ? 'Guest' : 'Guests'} · {search.rooms}{' '}
                  {search.rooms === 1 ? 'Room' : 'Rooms'}
                </span>
              </div>
            </div>
            <ChevronDown
              className={`w-4 h-4 text-[#5A6778] shrink-0 transition-transform ${
                guestOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {guestOpen && (
            <div className="absolute right-0 top-[calc(100%+8px)] w-full md:w-72 bg-white rounded-2xl border border-[#E6DDD0] shadow-card-hover z-40 p-4 space-y-4 animate-modal">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-[#0F2138]">Adults</p>
                  <p className="text-xs text-[#5A6778]">Ages 13 or above</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setSearch((prev) => ({ ...prev, adults: Math.max(1, prev.adults - 1) }))
                    }
                    className="w-8 h-8 rounded-full border border-[#D7CBB8] flex items-center justify-center text-[#0F2138] hover:border-[#0F2138] transition-colors"
                    aria-label="Decrease adults"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-5 text-center text-sm font-semibold">{search.adults}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setSearch((prev) => ({ ...prev, adults: Math.min(10, prev.adults + 1) }))
                    }
                    className="w-8 h-8 rounded-full border border-[#D7CBB8] flex items-center justify-center text-[#0F2138] hover:border-[#0F2138] transition-colors"
                    aria-label="Increase adults"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-[#0F2138]">Children</p>
                  <p className="text-xs text-[#5A6778]">Ages 0–12</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setSearch((prev) => ({ ...prev, children: Math.max(0, prev.children - 1) }))
                    }
                    className="w-8 h-8 rounded-full border border-[#D7CBB8] flex items-center justify-center text-[#0F2138] hover:border-[#0F2138] transition-colors"
                    aria-label="Decrease children"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-5 text-center text-sm font-semibold">{search.children}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setSearch((prev) => ({ ...prev, children: Math.min(6, prev.children + 1) }))
                    }
                    className="w-8 h-8 rounded-full border border-[#D7CBB8] flex items-center justify-center text-[#0F2138] hover:border-[#0F2138] transition-colors"
                    aria-label="Increase children"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="pt-3 border-t border-[#F3EFE8] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BedDouble className="w-4 h-4 text-[#C5A059]" />
                  <div>
                    <p className="text-sm font-semibold text-[#0F2138]">Rooms</p>
                    <p className="text-xs text-[#5A6778]">Suites &amp; rooms</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setSearch((prev) => ({ ...prev, rooms: Math.max(1, prev.rooms - 1) }))
                    }
                    className="w-8 h-8 rounded-full border border-[#D7CBB8] flex items-center justify-center text-[#0F2138] hover:border-[#0F2138] transition-colors"
                    aria-label="Decrease rooms"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-5 text-center text-sm font-semibold">{search.rooms}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setSearch((prev) => ({ ...prev, rooms: Math.min(6, prev.rooms + 1) }))
                    }
                    className="w-8 h-8 rounded-full border border-[#D7CBB8] flex items-center justify-center text-[#0F2138] hover:border-[#0F2138] transition-colors"
                    aria-label="Increase rooms"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setGuestOpen(false)}
                className="w-full py-2 rounded-xl bg-[#0F2138] text-white text-xs font-semibold hover:bg-[#18304F] transition-colors"
              >
                Apply Selection
              </button>
            </div>
          )}
        </div>

        {/* Submit */}
        <div className="md:col-span-2 flex">
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#0F2138] hover:bg-[#18304F] text-white font-semibold text-sm transition-all duration-200 shadow-sm hover:shadow cursor-pointer"
          >
            <Search className="w-4 h-4 text-[#C5A059]" />
            <span>Search Hotels</span>
          </button>
        </div>
      </div>
    </form>
  )
}
