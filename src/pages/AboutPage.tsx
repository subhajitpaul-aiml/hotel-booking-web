import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Award, Compass, ShieldCheck, Sparkles } from 'lucide-react'
import { ImageWithFallback } from '../components/ImageWithFallback'

export const AboutPage: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-[#FAF8F5] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center py-6">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A8843E]">
              Our Philosophy
            </span>
            <h1 className="text-3xl md:text-5xl font-bold text-[#0F2138] leading-tight">
              Hospitality Rooted in Craft, Sense of Place, and Quiet Luxury.
            </h1>
            <p className="text-base text-[#5A6778] leading-relaxed">
              Founded in 2022, Stayora was built to replace cluttered hotel marketplaces with an
              architecturally minded collection of stays. We personally visit and verify every
              heritage palace, mountain chalet, and coastal villa in our portfolio.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-4">
              {[
                { value: '350+', label: 'Verified Stays' },
                { value: '8', label: 'Iconic Regions' },
                { value: '4.89', label: 'Guest Score' },
              ].map((stat) => (
                <div key={stat.label} className="p-4 rounded-2xl bg-white border border-[#E6DDD0]">
                  <p className="text-2xl font-bold text-[#0F2138]">{stat.value}</p>
                  <p className="text-xs text-[#5A6778] mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden shadow-card-hover aspect-[4/3]">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1400&q=85"
                alt="Stayora curated hotel suite"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Compass,
              title: 'Curated Over Crowded',
              body: 'Rather than listing tens of thousands of unvetted rooms, we select the top 4% of properties per city for design, calm, and genuine service.',
            },
            {
              icon: ShieldCheck,
              title: 'Transparent Rates',
              body: 'Every room price clearly displays nightly rates, taxes, and cancellation policies upfront with zero surprise checkout fees.',
            },
            {
              icon: Award,
              title: 'Local Preservation',
              body: 'We partner closely with independent palace restorers, Himalayan tea estates, and coastal eco-villas to support regional heritage.',
            },
          ].map(({ icon: Icon, title, body }) => (
            <div key={title} className="bg-white p-7 rounded-2xl border border-[#E6DDD0] shadow-card">
              <div className="w-11 h-11 rounded-xl bg-[#0F2138] text-[#C5A059] flex items-center justify-center mb-4">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#0F2138] mb-2">{title}</h3>
              <p className="text-sm text-[#5A6778] leading-relaxed">{body}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-3xl bg-[#0F2138] text-white p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A059]">
              <Sparkles className="w-3.5 h-3.5" />
              Begin Your Journey
            </span>
            <h2 className="text-2xl md:text-3xl font-bold">Ready to discover your next stay?</h2>
          </div>
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#C5A059] text-[#0A1727] text-sm font-bold hover:bg-[#D4B574] transition-colors shrink-0"
          >
            Explore Hotels
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  )
}
