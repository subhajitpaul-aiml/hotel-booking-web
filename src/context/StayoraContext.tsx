import React, { createContext, useContext, useEffect, useState } from 'react'
import type { BookingRecord, SearchState, UserProfile } from '../types/hotel'
import { type CurrencyCode, getDefaultDates } from '../utils/formatters'

export type ModalType =
  | null
  | 'login'
  | 'signup'
  | 'list-property'
  | 'favorites'
  | 'bookings'

interface ToastMessage {
  id: number
  text: string
}

interface StayoraContextValue {
  search: SearchState
  setSearch: React.Dispatch<React.SetStateAction<SearchState>>
  favorites: string[]
  toggleFavorite: (hotelId: string, hotelName?: string) => void
  isFavorite: (hotelId: string) => boolean
  bookings: BookingRecord[]
  addBooking: (booking: Omit<BookingRecord, 'id' | 'createdAt' | 'status'>) => BookingRecord
  user: UserProfile | null
  login: (email: string, name?: string) => void
  logout: () => void
  currency: CurrencyCode
  setCurrency: (c: CurrencyCode) => void
  activeModal: ModalType
  setActiveModal: (modal: ModalType) => void
  toast: ToastMessage | null
  showToast: (text: string) => void
}

const StayoraContext = createContext<StayoraContextValue | undefined>(undefined)

const DEFAULT_DATES = getDefaultDates()

export const StayoraProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [search, setSearch] = useState<SearchState>({
    destination: '',
    checkIn: DEFAULT_DATES.checkIn,
    checkOut: DEFAULT_DATES.checkOut,
    adults: 2,
    children: 0,
    rooms: 1,
  })

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('stayora_favorites')
      return saved ? JSON.parse(saved) : ['hotel-rajbari-kolkata', 'hotel-avelon-goa']
    } catch {
      return ['hotel-rajbari-kolkata', 'hotel-avelon-goa']
    }
  })

  const [bookings, setBookings] = useState<BookingRecord[]>(() => {
    try {
      const saved = localStorage.getItem('stayora_bookings')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem('stayora_user')
      return saved ? JSON.parse(saved) : null
    } catch {
      return null
    }
  })

  const [currency, setCurrency] = useState<CurrencyCode>('INR')
  const [activeModal, setActiveModal] = useState<ModalType>(null)
  const [toast, setToast] = useState<ToastMessage | null>(null)

  useEffect(() => {
    try {
      localStorage.setItem('stayora_favorites', JSON.stringify(favorites))
    } catch {
      // ignore storage quota errors
    }
  }, [favorites])

  useEffect(() => {
    try {
      localStorage.setItem('stayora_bookings', JSON.stringify(bookings))
    } catch {
      // ignore
    }
  }, [bookings])

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem('stayora_user', JSON.stringify(user))
      } else {
        localStorage.removeItem('stayora_user')
      }
    } catch {
      // ignore
    }
  }, [user])

  const showToast = (text: string) => {
    const id = Date.now()
    setToast({ id, text })
    window.setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev))
    }, 3200)
  }

  const toggleFavorite = (hotelId: string, hotelName?: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(hotelId)
      const next = exists ? prev.filter((id) => id !== hotelId) : [...prev, hotelId]
      showToast(
        exists
          ? `Removed${hotelName ? ` ${hotelName}` : ''} from Saved Stays`
          : `Saved${hotelName ? ` ${hotelName}` : ''} to your wishlist`
      )
      return next
    })
  }

  const isFavorite = (hotelId: string) => favorites.includes(hotelId)

  const addBooking = (booking: Omit<BookingRecord, 'id' | 'createdAt' | 'status'>) => {
    const record: BookingRecord = {
      ...booking,
      id: `STY-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      status: 'Confirmed',
    }
    setBookings((prev) => [record, ...prev])
    return record
  }

  const login = (email: string, name?: string) => {
    const displayName =
      name?.trim() ||
      email
        .split('@')[0]
        .replace(/[._-]/g, ' ')
        .replace(/\b\w/g, (l) => l.toUpperCase())
    const initials = displayName
      .split(' ')
      .map((p) => p[0])
      .join('')
      .slice(0, 2)
      .toUpperCase()
    setUser({ name: displayName, email, initials })
    setActiveModal(null)
    showToast(`Welcome to Stayora, ${displayName}`)
  }

  const logout = () => {
    setUser(null)
    showToast('You have been signed out')
  }

  return (
    <StayoraContext.Provider
      value={{
        search,
        setSearch,
        favorites,
        toggleFavorite,
        isFavorite,
        bookings,
        addBooking,
        user,
        login,
        logout,
        currency,
        setCurrency,
        activeModal,
        setActiveModal,
        toast,
        showToast,
      }}
    >
      {children}
    </StayoraContext.Provider>
  )
}

export function useStayora() {
  const ctx = useContext(StayoraContext)
  if (!ctx) throw new Error('useStayora must be used inside StayoraProvider')
  return ctx
}
