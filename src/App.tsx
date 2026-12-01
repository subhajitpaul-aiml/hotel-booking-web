import React, { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { StayoraProvider, useStayora } from './context/StayoraContext'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { AuthModal } from './components/AuthModal'
import { ListPropertyModal } from './components/ListPropertyModal'
import { SavedTripsModal } from './components/SavedTripsModal'
import { HomePage } from './pages/HomePage'
import { ExploreHotelsPage } from './pages/ExploreHotelsPage'
import { HotelDetailsPage } from './pages/HotelDetailsPage'
import { DestinationsPage } from './pages/DestinationsPage'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

const ToastBanner: React.FC = () => {
  const { toast } = useStayora()
  if (!toast) return null

  return (
    <div className="fixed bottom-6 right-6 z-50 px-5 py-3 rounded-2xl bg-[#0F2138] text-white text-xs font-semibold shadow-search border border-[#C5A059]/60 animate-modal">
      {toast.text}
    </div>
  )
}

export function App() {
  return (
    <StayoraProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#0F2138]">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/explore" element={<ExploreHotelsPage />} />
              <Route path="/hotels/:id" element={<HotelDetailsPage />} />
              <Route path="/destinations" element={<DestinationsPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>
          <Footer />
          <AuthModal />
          <ListPropertyModal />
          <SavedTripsModal />
          <ToastBanner />
        </div>
      </BrowserRouter>
    </StayoraProvider>
  )
}

export default App
