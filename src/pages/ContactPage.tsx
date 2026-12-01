import React, { useState } from 'react'
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react'
import { useStayora } from '../context/StayoraContext'

export const ContactPage: React.FC = () => {
  const { showToast } = useStayora()
  const [sent, setSent] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [topic, setTopic] = useState('Booking Assistance')
  const [message, setMessage] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
    showToast('Concierge inquiry received')
  }

  return (
    <div className="pt-24 pb-20 bg-[#FAF8F5] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 pt-4">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A8843E]">
            24/7 Concierge Desk
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-[#0F2138] mt-2">
            We’re Here to Assist Your Stay
          </h1>
          <p className="text-sm md:text-base text-[#5A6778] mt-3 leading-relaxed">
            Whether you need custom group itineraries, airport chauffeur coordination, or help
            modifying an existing stay, our hospitality specialists respond within 15 minutes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-5">
            {[
              {
                icon: Phone,
                title: '24/7 Toll-Free Concierge',
                detail: '+91 1800 202 8899',
                sub: 'Direct priority line for active reservations',
              },
              {
                icon: Mail,
                title: 'Email Support',
                detail: 'concierge@stayora.in',
                sub: 'Average response time under 30 minutes',
              },
              {
                icon: Clock,
                title: 'Partner Relations',
                detail: 'partnerships@stayora.in',
                sub: 'Monday – Saturday, 9:00 AM – 7:00 PM IST',
              },
              {
                icon: MapPin,
                title: 'Hospitality Studios',
                detail: 'Park Street, Kolkata · Lavelle Road, Bengaluru',
                sub: 'By private appointment',
              },
            ].map(({ icon: Icon, title, detail, sub }) => (
              <div
                key={title}
                className="bg-white p-5 rounded-2xl border border-[#E6DDD0] shadow-card flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-[#0F2138] text-[#C5A059] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#0F2138]">{title}</h3>
                  <p className="text-sm font-medium text-[#0F2138] mt-0.5">{detail}</p>
                  <p className="text-xs text-[#5A6778] mt-0.5">{sub}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-7 bg-white rounded-3xl border border-[#E6DDD0] shadow-card p-7 md:p-9">
            {sent ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h2 className="text-2xl font-bold text-[#0F2138]">Message Sent</h2>
                <p className="text-sm text-[#5A6778] max-w-md mx-auto">
                  Thank you, <span className="font-semibold text-[#0F2138]">{name}</span>. A
                  dedicated Stayora concierge specialist will reply to{' '}
                  <span className="font-medium text-[#0F2138]">{email}</span> shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false)
                    setMessage('')
                  }}
                  className="px-5 py-2.5 rounded-xl bg-[#0F2138] text-white text-sm font-semibold cursor-pointer"
                >
                  Send Another Note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="text-2xl font-bold text-[#0F2138]">Send a Concierge Note</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#5A6778] mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Riya Sen"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#D7CBB8] text-sm focus:outline-none focus:border-[#0F2138]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#5A6778] mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="riya@example.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#D7CBB8] text-sm focus:outline-none focus:border-[#0F2138]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#5A6778] mb-1.5">
                    Topic
                  </label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#D7CBB8] text-sm bg-white focus:outline-none focus:border-[#0F2138]"
                  >
                    <option>Booking Assistance</option>
                    <option>Bespoke Group / Wedding Retreat</option>
                    <option>Property Partnership</option>
                    <option>Corporate Concierge</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#5A6778] mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your preferred dates, destination, or special requests..."
                    className="w-full px-4 py-3 rounded-xl border border-[#D7CBB8] text-sm focus:outline-none focus:border-[#0F2138]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0F2138] hover:bg-[#18304F] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4 text-[#C5A059]" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
