import React from 'react'
import { Link } from 'react-router-dom'
import { Globe, Mail, MapPin, Phone } from 'lucide-react'
import { DESTINATIONS } from '../data/destinations'
import { useStayora } from '../context/StayoraContext'
import { CURRENT_YEAR } from '../utils/formatters'
import { Logo } from './Logo'

export const Footer: React.FC = () => {
  const { setActiveModal } = useStayora()

  return (
    <footer className="bg-[#0A1727] text-white/85 border-t border-[#18304F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* About Stayora */}
          <div className="lg:col-span-4 space-y-4">
            <Logo variant="light" />
            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              Stayora is a curated luxury hospitality platform connecting discerning travelers with
              verified heritage palaces, coastal villas, mountain lodges, and boutique urban stays
              across India.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="#instagram"
                onClick={(e) => e.preventDefault()}
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/12 flex items-center justify-center text-white/75 hover:text-[#C5A059] hover:border-[#C5A059]/60 transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="#twitter"
                onClick={(e) => e.preventDefault()}
                aria-label="X / Twitter"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/12 flex items-center justify-center text-white/75 hover:text-[#C5A059] hover:border-[#C5A059]/60 transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="#linkedin"
                onClick={(e) => e.preventDefault()}
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/12 flex items-center justify-center text-white/75 hover:text-[#C5A059] hover:border-[#C5A059]/60 transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a
                href="#journal"
                onClick={(e) => e.preventDefault()}
                aria-label="Editorial Journal"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/12 flex items-center justify-center text-white/75 hover:text-[#C5A059] hover:border-[#C5A059]/60 transition-colors"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3.5">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A059]">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-white/75 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/explore" className="text-white/75 hover:text-white transition-colors">
                  Explore Hotels
                </Link>
              </li>
              <li>
                <Link
                  to="/destinations"
                  className="text-white/75 hover:text-white transition-colors"
                >
                  Destinations
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-white/75 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveModal('list-property')}
                  className="text-white/75 hover:text-white transition-colors cursor-pointer"
                >
                  List Your Property
                </button>
              </li>
            </ul>
          </div>

          {/* Popular Destinations */}
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A059]">
              Popular Destinations
            </h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {DESTINATIONS.map((dest) => (
                <li key={dest.id}>
                  <Link
                    to={`/explore?destination=${encodeURIComponent(dest.city)}`}
                    className="text-white/75 hover:text-white transition-colors"
                  >
                    {dest.city}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Support */}
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A059]">
              Customer Support
            </h4>
            <ul className="space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                <span>
                  24/7 Concierge Desk
                  <br />
                  <span className="text-white font-medium">+91 1800 202 8899</span>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                <span>concierge@stayora.in</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                <span>Park Street Heritage Wing, Kolkata &amp; Lavelle Road, Bengaluru</span>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="inline-block text-xs font-semibold text-[#E4CF9E] hover:underline pt-1"
                >
                  Visit Support Center →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>© {CURRENT_YEAR} Stayora Hospitality Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/about" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/about" className="hover:text-white transition-colors">
              Terms of Stay
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Cancellation Guarantee
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
