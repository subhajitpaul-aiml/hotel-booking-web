import React, { useState } from 'react'
import { Building2, CheckCircle2, X } from 'lucide-react'
import { useStayora } from '../context/StayoraContext'

export const ListPropertyModal: React.FC = () => {
  const { activeModal, setActiveModal, showToast } = useStayora()
  const [submitted, setSubmitted] = useState(false)
  const [propertyName, setPropertyName] = useState('')
  const [city, setCity] = useState('Jaipur')
  const [propertyType, setPropertyType] = useState('Boutique Resort')
  const [email, setEmail] = useState('')

  if (activeModal !== 'list-property') return null

  const handleClose = () => {
    setSubmitted(false)
    setActiveModal(null)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    showToast('Property curation request submitted')
  }

  return (
    <div className="fixed inset-0 z-50 bg-[#0A1727]/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full p-7 border border-[#E6DDD0] shadow-search relative animate-modal">
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#FAF8F5] flex items-center justify-center text-[#5A6778] hover:text-[#0F2138] cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-[#0F2138]">Application Received</h3>
            <p className="text-sm text-[#5A6778] max-w-sm mx-auto leading-relaxed">
              Thank you for submitting <span className="font-semibold text-[#0F2138]">{propertyName}</span>{' '}
              in {city}. Our hospitality curation team will review your portfolio and reach out at{' '}
              <span className="font-medium text-[#0F2138]">{email}</span> within 48 hours.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-2 px-6 py-2.5 rounded-xl bg-[#0F2138] text-white text-sm font-semibold cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-2xl bg-[#FAF8F5] border border-[#E6DDD0] flex items-center justify-center text-[#C5A059]">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-[#0F2138]">Partner with Stayora</h2>
                <p className="text-xs text-[#5A6778]">
                  List your heritage palace, boutique hotel, or luxury villa.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#5A6778] mb-1.5">
                  Property Name
                </label>
                <input
                  type="text"
                  required
                  value={propertyName}
                  onChange={(e) => setPropertyName(e.target.value)}
                  placeholder="e.g. Villa Marigold Heritage"
                  className="w-full px-4 py-2.5 rounded-xl border border-[#D7CBB8] text-sm focus:outline-none focus:border-[#0F2138]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#5A6778] mb-1.5">
                    City / Destination
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D7CBB8] text-sm bg-white focus:outline-none focus:border-[#0F2138]"
                  >
                    {['Kolkata', 'Darjeeling', 'Goa', 'Jaipur', 'Mumbai', 'Delhi', 'Manali', 'Bangalore', 'Other'].map(
                      (c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      )
                    )}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#5A6778] mb-1.5">
                    Property Type
                  </label>
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D7CBB8] text-sm bg-white focus:outline-none focus:border-[#0F2138]"
                  >
                    {[
                      'Luxury Hotel',
                      'Heritage Palace',
                      'Boutique Resort',
                      'Mountain Lodge',
                      'Beachfront Villa',
                    ].map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#5A6778] mb-1.5">
                  Owner / Hospitality Manager Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="partnerships@yourhotel.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-[#D7CBB8] text-sm focus:outline-none focus:border-[#0F2138]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#0F2138] hover:bg-[#18304F] text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                Submit for Curation Review
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
