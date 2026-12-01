import React from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Calendar, MapPin } from 'lucide-react'
import { DESTINATIONS } from '../data/destinations'
import { useStayora } from '../context/StayoraContext'
import { formatPrice } from '../utils/formatters'
import { ImageWithFallback } from '../components/ImageWithFallback'

export const DestinationsPage: React.FC = () => {
  const { setSearch, currency } = useStayora()
  const navigate = useNavigate()

  const handleExplore = (city: string) => {
    setSearch((prev) => ({ ...prev, destination: city }))
    navigate(`/explore?destination=${encodeURIComponent(city)}`)
  }

  return (
    <div className="pt-24 pb-20 bg-[#FAF8F5] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 pt-4">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A8843E]">
            Stayora Atlas
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-[#0F2138] mt-2">
            Destinations Across India
          </h1>
          <p className="text-sm md:text-base text-[#5A6778] mt-3 leading-relaxed">
            Eight extraordinary cities and landscapes, each anchored by heritage palaces, alpine
            sanctuaries, and coastal retreats hand-verified by our curators.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {DESTINATIONS.map((dest) => (
            <article
              key={dest.id}
              className="group bg-white rounded-3xl border border-[#E6DDD0] overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col sm:flex-row"
            >
              <div className="sm:w-56 md:w-64 shrink-0 relative overflow-hidden aspect-[4/3] sm:aspect-auto">
                <ImageWithFallback
                  src={dest.image}
                  alt={dest.city}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full bg-[#0F2138]/85 text-white text-[11px] font-medium">
                  {dest.propertyCount} properties
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <p className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-[#A8843E]">
                    <MapPin className="w-3 h-3" />
                    {dest.state}
                  </p>
                  <h2 className="text-2xl font-bold text-[#0F2138] mt-1">{dest.city}</h2>
                  <p className="text-xs font-medium text-[#5A6778] mt-0.5">{dest.tagline}</p>
                  <p className="text-sm text-[#4A5568] mt-3 leading-relaxed">{dest.description}</p>
                </div>

                <div className="pt-4 border-t border-[#F3EFE8] flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] text-[#5A6778] inline-flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-[#C5A059]" />
                      Best: {dest.bestSeason}
                    </p>
                    <p className="text-sm font-bold text-[#0F2138] mt-0.5">
                      From {formatPrice(dest.startingPrice, currency)} / night
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleExplore(dest.city)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0F2138] hover:bg-[#18304F] text-white text-xs font-semibold transition-colors cursor-pointer shrink-0"
                  >
                    Explore Stays
                    <ArrowRight className="w-3.5 h-3.5 text-[#C5A059]" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
