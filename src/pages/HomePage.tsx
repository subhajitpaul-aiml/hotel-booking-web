import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Check,
  Copy,
  Headphones,
  Mail,
  ShieldCheck,
  Sparkles,
  Star,
  Zap,
} from 'lucide-react'
import { DESTINATIONS } from '../data/destinations'
import { HOTELS } from '../data/hotels'
import { TESTIMONIALS } from '../data/testimonials'
import { useStayora } from '../context/StayoraContext'
import { formatPrice } from '../utils/formatters'
import { SearchBar } from '../components/SearchBar'
import { HotelCard } from '../components/HotelCard'
import { ImageWithFallback } from '../components/ImageWithFallback'

export const HomePage: React.FC = () => {
  const { setSearch, currency, showToast } = useStayora()
  const navigate = useNavigate()
  const [copiedCode, setCopiedCode] = useState<string | null>(null)
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false)

  const featuredHotels = HOTELS.filter((h) => h.featured)

  const handleDestinationClick = (city: string) => {
    setSearch((prev) => ({ ...prev, destination: city }))
    navigate(`/explore?destination=${encodeURIComponent(city)}`)
  }

  const handleCopyCode = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => {})
    setCopiedCode(code)
    showToast(`Promo code ${code} copied to clipboard`)
    window.setTimeout(() => setCopiedCode(null), 2500)
  }

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newsletterEmail.trim()) return
    setNewsletterSubscribed(true)
    setNewsletterEmail('')
    showToast('Welcome to the Stayora Private Dispatch')
  }

  const pillars = [
    {
      icon: ShieldCheck,
      title: 'Best Price Guarantee',
      description:
        'Direct partnerships with heritage palaces and boutique hotels mean transparent rates with zero hidden booking markups.',
    },
    {
      icon: BadgeCheck,
      title: 'Verified Hotels',
      description:
        'Every property passes a 40-point architectural, service, and cleanliness inspection by our hospitality curators.',
    },
    {
      icon: Zap,
      title: 'Easy Booking Experience',
      description:
        'Instant room confirmation, flexible 48-hour cancellation on most stays, and effortless date adjustments.',
    },
    {
      icon: Headphones,
      title: '24/7 Customer Support',
      description:
        'Dedicated travel concierges available around the clock for airport transfers, suite upgrades, and bespoke requests.',
    },
  ]

  return (
    <div className="bg-[#FAF8F5]">
      {/* HERO SECTION */}
      <section className="relative min-h-[680px] lg:min-h-[740px] flex items-center pt-24 pb-20 overflow-hidden">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1920&q=85"
          alt="Luxury resort courtyard pool at twilight"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1727]/72 via-[#0A1727]/50 to-[#0A1727]/75" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl mb-9 md:mb-11">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/12 backdrop-blur-md border border-[#C5A059]/45 text-[#E4CF9E] text-xs font-semibold uppercase tracking-[0.16em] mb-5">
              <Sparkles className="w-3.5 h-3.5" />
              Curated Collection · 350+ Verified Stays
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-bold text-white leading-[1.08] tracking-tight mb-4">
              Find Your Perfect Stay, Anywhere.
            </h1>
            <p className="text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed">
              Discover beautiful destinations and unforgettable hotel experiences.
            </p>
          </div>

          <SearchBar variant="hero" />

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/80">
            <span className="inline-flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-[#C5A059]" />
              Best Rate Guaranteed
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BadgeCheck className="w-3.5 h-3.5 text-[#C5A059]" />
              No Hidden Resort Fees
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5 text-[#C5A059] fill-[#C5A059]" />
              4.89 Average Guest Rating
            </span>
          </div>
        </div>
      </section>

      {/* POPULAR DESTINATIONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-18 md:py-22">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A8843E]">
              Iconic Regions
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0F2138] mt-1.5">
              Popular Destinations
            </h2>
            <p className="text-sm text-[#5A6778] mt-2 max-w-xl">
              From misty Himalayan tea estates to sun-washed South Goa villas, explore India’s most
              celebrated sanctuaries.
            </p>
          </div>
          <Link
            to="/destinations"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F2138] hover:text-[#A8843E] transition-colors shrink-0"
          >
            View all destinations
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {DESTINATIONS.map((dest) => (
            <button
              key={dest.id}
              type="button"
              onClick={() => handleDestinationClick(dest.city)}
              className="group relative rounded-2xl overflow-hidden aspect-[4/5] text-left shadow-card hover:shadow-card-hover transition-all duration-300 cursor-pointer"
            >
              <ImageWithFallback
                src={dest.image}
                alt={`${dest.city}, ${dest.state}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1727]/90 via-[#0A1727]/25 to-transparent" />

              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full bg-white/18 backdrop-blur-md text-white text-[11px] font-medium border border-white/20">
                  {dest.propertyCount} stays
                </span>
                <span className="w-8 h-8 rounded-full bg-white/90 text-[#0F2138] flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>

              <div className="absolute bottom-5 left-5 right-5 text-white">
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#E4CF9E] font-semibold">
                  {dest.state}
                </p>
                <h3 className="text-2xl font-bold mt-0.5">{dest.city}</h3>
                <p className="text-xs text-white/80 mt-1 line-clamp-1">{dest.tagline}</p>
                <p className="text-xs font-medium text-white/90 mt-2.5 pt-2.5 border-t border-white/15">
                  From {formatPrice(dest.startingPrice, currency)} / night
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* FEATURED HOTELS */}
      <section className="bg-white border-y border-[#E6DDD0]/70 py-18 md:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A8843E]">
                Handpicked by Curators
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#0F2138] mt-1.5">
                Featured Hotels &amp; Palaces
              </h2>
              <p className="text-sm text-[#5A6778] mt-2 max-w-xl">
                Exceptional properties loved for timeless architecture, warm hospitality, and
                memorable settings.
              </p>
            </div>
            <Link
              to="/explore"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#D7CBB8] hover:border-[#0F2138] text-sm font-semibold text-[#0F2138] transition-colors shrink-0"
            >
              Explore all hotels
              <ArrowRight className="w-4 h-4 text-[#C5A059]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredHotels.map((hotel) => (
              <HotelCard key={hotel.id} hotel={hotel} />
            ))}
          </div>
        </div>
      </section>

      {/* SPECIAL OFFERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-18 md:py-22">
        <div className="mb-10">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A8843E]">
            Seasonal Privileges
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0F2138] mt-1.5">
            Exclusive Stayora Offers
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Primary Banner */}
          <div className="lg:col-span-7 relative rounded-3xl overflow-hidden min-h-[340px] flex items-end p-7 md:p-9 shadow-card group">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1400&q=85"
              alt="Royal Heritage Palace courtyard"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A1727]/92 via-[#0A1727]/70 to-[#0A1727]/25" />
            <div className="relative z-10 max-w-lg text-white space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-[#C5A059] text-[#0A1727] text-xs font-bold uppercase tracking-wider">
                Save 25% · Heritage Season
              </span>
              <h3 className="text-2xl md:text-3xl font-bold leading-snug">
                Royal Palace &amp; Courtyard Escape in Jaipur &amp; Kolkata
              </h3>
              <p className="text-sm text-white/80 leading-relaxed">
                Enjoy 25% off Heritage Suites plus complimentary high-tea service and late 2:00 PM
                check-out for stays of 2+ nights.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => handleCopyCode('STAYORA25')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 backdrop-blur-md border border-white/25 text-xs font-semibold text-white hover:bg-white/25 transition-colors cursor-pointer"
                >
                  Code: <span className="text-[#E4CF9E] font-bold">STAYORA25</span>
                  {copiedCode === 'STAYORA25' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-300" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
                <Link
                  to="/explore?destination=Jaipur"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#0F2138] text-xs font-bold hover:bg-[#FAF8F5] transition-colors"
                >
                  Claim Offer
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Secondary Stacked Offers */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex-1 rounded-3xl bg-[#0F2138] text-white p-7 border border-[#1E3A5F] shadow-card flex flex-col justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C5A059]">
                  Coastal Privilege · Goa
                </span>
                <h3 className="text-xl font-bold mt-2">Stay 3 Nights, Pay for 2 in South Goa</h3>
                <p className="text-sm text-white/75 mt-1.5 leading-relaxed">
                  Book any Private Plunge Pool Villa for two nights and receive your third coastal
                  night on us, including airport sedan transfers.
                </p>
              </div>
              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => handleCopyCode('WELCOME10')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E4CF9E] hover:underline cursor-pointer"
                >
                  {copiedCode === 'WELCOME10' ? 'Copied WELCOME10!' : 'Copy code: WELCOME10'}
                </button>
                <Link
                  to="/explore?destination=Goa"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#C5A059] text-[#0A1727] text-xs font-bold hover:bg-[#D4B574] transition-colors"
                >
                  Explore Goa
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="flex-1 rounded-3xl bg-[#F3EFE8] p-7 border border-[#E6DDD0] shadow-card flex flex-col justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#A8843E]">
                  Himalayan Winter · Darjeeling &amp; Manali
                </span>
                <h3 className="text-xl font-bold text-[#0F2138] mt-2">
                  Complimentary Spa &amp; Fireside Breakfast
                </h3>
                <p className="text-sm text-[#5A6778] mt-1.5 leading-relaxed">
                  Reserve any mountain lodge suite this winter and enjoy two 60-minute Ayurvedic
                  therapies plus daily organic mountain breakfasts.
                </p>
              </div>
              <div className="flex items-center justify-between pt-2">
                <span className="text-xs font-medium text-[#5A6778]">Valid until 31 Mar 2027</span>
                <Link
                  to="/explore?destination=Darjeeling"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0F2138] text-white text-xs font-semibold hover:bg-[#18304F] transition-colors"
                >
                  View Mountain Lodges
                  <ArrowRight className="w-3.5 h-3.5 text-[#C5A059]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE STAYORA */}
      <section className="bg-white border-y border-[#E6DDD0]/70 py-18 md:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A8843E]">
              The Stayora Standard
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0F2138] mt-1.5">
              Why Choose Stayora?
            </h2>
            <p className="text-sm text-[#5A6778] mt-2.5">
              Thoughtful curation meets effortless booking, built for travelers who value design,
              authenticity, and peace of mind.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#E6DDD0]/80 hover:border-[#C5A059]/70 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-[#0F2138] text-[#C5A059] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-[#0F2138] mb-2">{title}</h3>
                <p className="text-sm text-[#5A6778] leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOMER TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-18 md:py-22">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A8843E]">
              Guest Stories
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0F2138] mt-1.5">
              Loved by Discerning Travelers
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#E6DDD0] text-xs font-semibold text-[#0F2138]">
            <Star className="w-3.5 h-3.5 fill-[#C5A059] text-[#C5A059]" />
            4.89 / 5 across 4,200+ verified stays
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="bg-white p-7 rounded-2xl border border-[#E6DDD0]/80 shadow-card flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-[#C5A059] text-[#C5A059]" />
                  ))}
                </div>
                <p className="text-sm text-[#0F2138]/90 leading-relaxed">“{item.quote}”</p>
              </div>

              <div className="pt-4 border-t border-[#F3EFE8] flex items-center gap-3.5">
                <ImageWithFallback
                  src={item.avatar}
                  alt={item.name}
                  className="w-11 h-11 rounded-full object-cover shrink-0 border border-[#E6DDD0]"
                />
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#0F2138] truncate">{item.name}</p>
                  <p className="text-xs text-[#5A6778] truncate">
                    {item.role} · {item.city}
                  </p>
                  <p className="text-[11px] font-medium text-[#A8843E] truncate mt-0.5">
                    Stayed at {item.hotelName}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* NEWSLETTER SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-3xl bg-[#0F2138] text-white p-8 md:p-12 lg:p-14 relative overflow-hidden border border-[#1E3A5F] shadow-card">
          <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-[#C5A059]/10 pointer-events-none" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
                <Mail className="w-3.5 h-3.5" />
                The Stayora Dispatch
              </span>
              <h2 className="text-2xl md:text-3xl font-bold leading-snug">
                Receive Private Rates &amp; Newly Curated Openings
              </h2>
              <p className="text-sm text-white/75 max-w-xl leading-relaxed">
                Join 45,000+ travelers receiving our monthly edit of architectural stays, seasonal
                villa offers, and insider neighborhood guides.
              </p>
            </div>

            <div className="lg:col-span-5">
              {newsletterSubscribed ? (
                <div className="p-4 rounded-2xl bg-white/10 border border-[#C5A059]/45 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#C5A059] text-[#0A1727] flex items-center justify-center shrink-0">
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">You’re on the list</p>
                    <p className="text-xs text-white/75">
                      Watch your inbox for our next private collection issue.
                    </p>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleNewsletterSubmit}
                  className="flex flex-col sm:flex-row gap-2.5 bg-white/8 p-2 rounded-2xl border border-white/15"
                >
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email address"
                    aria-label="Email address"
                    className="flex-1 px-4 py-3 rounded-xl bg-transparent text-sm text-white placeholder:text-white/55 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl bg-[#C5A059] hover:bg-[#D4B574] text-[#0A1727] text-sm font-bold transition-colors shrink-0 cursor-pointer"
                  >
                    Subscribe
                  </button>
                </form>
              )}
              <p className="text-[11px] text-white/50 mt-2.5 px-1">
                Curated once a month. Unsubscribe anytime with one click.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
