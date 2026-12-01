import React, { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Building2, CalendarCheck, Heart, LogOut, Menu, X } from 'lucide-react'
import { useStayora } from '../context/StayoraContext'
import { Logo } from './Logo'

export const Navbar: React.FC = () => {
  const { user, logout, favorites, bookings, currency, setCurrency, setActiveModal } = useStayora()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  const isHome = location.pathname === '/'
  const useTransparentHeader = isHome && !scrolled && !mobileOpen

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navItems = [
    { label: 'Home', to: '/' },
    { label: 'Explore Hotels', to: '/explore' },
    { label: 'Destinations', to: '/destinations' },
    { label: 'About Us', to: '/about' },
    { label: 'Contact', to: '/contact' },
  ]

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        useTransparentHeader
          ? 'bg-gradient-to-b from-[#0A1727]/80 via-[#0A1727]/45 to-transparent text-white py-3.5'
          : 'bg-white/95 backdrop-blur-md border-b border-[#E6DDD0]/80 text-[#0F2138] shadow-xs py-2.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <Link to="/" aria-label="Stayora Home" className="shrink-0">
          <Logo variant={useTransparentHeader ? 'light' : 'dark'} />
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors relative py-1 ${
                  useTransparentHeader
                    ? isActive
                      ? 'text-[#E4CF9E]'
                      : 'text-white/90 hover:text-white'
                    : isActive
                      ? 'text-[#0F2138] font-semibold'
                      : 'text-[#5A6778] hover:text-[#0F2138]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#C5A059]" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden lg:flex items-center gap-2.5">
          {/* Currency Toggle */}
          <button
            type="button"
            onClick={() => setCurrency(currency === 'INR' ? 'USD' : 'INR')}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              useTransparentHeader
                ? 'border-white/25 text-white/90 hover:bg-white/10'
                : 'border-[#E6DDD0] text-[#5A6778] hover:text-[#0F2138] hover:bg-[#FAF8F5]'
            }`}
            title="Switch currency"
          >
            {currency === 'INR' ? '₹ INR' : '$ USD'}
          </button>

          {/* Saved Favorites */}
          <button
            type="button"
            onClick={() => setActiveModal('favorites')}
            className={`relative p-2 rounded-xl transition-colors cursor-pointer ${
              useTransparentHeader
                ? 'text-white/90 hover:bg-white/10'
                : 'text-[#0F2138] hover:bg-[#FAF8F5]'
            }`}
            aria-label="Saved stays"
            title="Saved Stays"
          >
            <Heart className="w-4 h-4" />
            {favorites.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-[#C5A059] text-[#0F2138] text-[10px] font-bold flex items-center justify-center">
                {favorites.length}
              </span>
            )}
          </button>

          {/* Bookings button if user has trips */}
          {bookings.length > 0 && (
            <button
              type="button"
              onClick={() => setActiveModal('bookings')}
              className={`relative p-2 rounded-xl transition-colors cursor-pointer ${
                useTransparentHeader
                  ? 'text-white/90 hover:bg-white/10'
                  : 'text-[#0F2138] hover:bg-[#FAF8F5]'
              }`}
              aria-label="My Bookings"
              title="My Bookings"
            >
              <CalendarCheck className="w-4 h-4" />
              <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-[#0F2138] text-white text-[10px] font-bold flex items-center justify-center border border-[#C5A059]">
                {bookings.length}
              </span>
            </button>
          )}

          {user ? (
            <div className="flex items-center gap-2 pl-1">
              <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-[#FAF8F5] text-[#0F2138] border border-[#E6DDD0]">
                <span className="w-6 h-6 rounded-full bg-[#0F2138] text-[#E4CF9E] text-xs font-bold flex items-center justify-center">
                  {user.initials}
                </span>
                <span className="text-xs font-semibold max-w-[100px] truncate">{user.name}</span>
              </div>
              <button
                type="button"
                onClick={logout}
                className={`p-2 rounded-xl transition-colors cursor-pointer ${
                  useTransparentHeader
                    ? 'text-white/80 hover:bg-white/10'
                    : 'text-[#5A6778] hover:text-[#0F2138] hover:bg-[#FAF8F5]'
                }`}
                aria-label="Sign out"
                title="Sign out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setActiveModal('login')}
                className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  useTransparentHeader
                    ? 'text-white hover:bg-white/10'
                    : 'text-[#0F2138] hover:bg-[#FAF8F5]'
                }`}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => setActiveModal('signup')}
                className={`px-3.5 py-2 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                  useTransparentHeader
                    ? 'border-white/35 text-white hover:bg-white/15'
                    : 'border-[#D7CBB8] text-[#0F2138] hover:bg-[#FAF8F5]'
                }`}
              >
                Sign Up
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => setActiveModal('list-property')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#C5A059] hover:bg-[#B08B42] text-[#0A1727] text-sm font-semibold transition-colors shadow-xs cursor-pointer"
          >
            <Building2 className="w-3.5 h-3.5" />
            List Your Property
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveModal('favorites')}
            className={`relative p-2 rounded-xl ${
              useTransparentHeader ? 'text-white' : 'text-[#0F2138]'
            }`}
            aria-label="Saved stays"
          >
            <Heart className="w-5 h-5" />
            {favorites.length > 0 && (
              <span className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-[#C5A059] text-[#0F2138] text-[10px] font-bold flex items-center justify-center">
                {favorites.length}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className={`p-2 rounded-xl ${
              useTransparentHeader ? 'text-white' : 'text-[#0F2138]'
            }`}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white text-[#0F2138] border-t border-[#E6DDD0] shadow-card-hover px-5 py-5 space-y-4 animate-modal">
          <div className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2.5 rounded-xl text-sm font-medium ${
                    isActive ? 'bg-[#FAF8F5] text-[#0F2138] font-semibold' : 'text-[#5A6778]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="pt-3 border-t border-[#F3EFE8] flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCurrency(currency === 'INR' ? 'USD' : 'INR')}
              className="px-3 py-2 rounded-xl border border-[#E6DDD0] text-xs font-semibold text-[#0F2138]"
            >
              Currency: {currency}
            </button>
            {bookings.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  setActiveModal('bookings')
                }}
                className="px-3 py-2 rounded-xl border border-[#E6DDD0] text-xs font-semibold text-[#0F2138]"
              >
                My Bookings ({bookings.length})
              </button>
            )}
          </div>

          <div className="pt-2 flex flex-col gap-2.5">
            {user ? (
              <div className="flex items-center justify-between p-3 rounded-xl bg-[#FAF8F5]">
                <span className="text-sm font-semibold">{user.name}</span>
                <button
                  type="button"
                  onClick={logout}
                  className="text-xs font-semibold text-[#A8843E]"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    setActiveModal('login')
                  }}
                  className="py-2.5 rounded-xl border border-[#D7CBB8] text-sm font-semibold text-[#0F2138]"
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    setActiveModal('signup')
                  }}
                  className="py-2.5 rounded-xl bg-[#0F2138] text-white text-sm font-semibold"
                >
                  Sign Up
                </button>
              </div>
            )}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                setActiveModal('list-property')
              }}
              className="w-full py-2.5 rounded-xl bg-[#C5A059] text-[#0A1727] text-sm font-semibold"
            >
              List Your Property
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
