import type { Testimonial } from '../types/hotel'

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Ananya Chatterjee',
    role: 'Architectural Historian',
    city: 'London',
    hotelName: 'The Belvedere Rajbari, Kolkata',
    rating: 5,
    quote:
      'Stayora curated a heritage suite I never would have discovered on ordinary aggregators. From instant confirmation to the private tea conservatory, everything felt bespoke.',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&q=85',
  },
  {
    id: 'test-2',
    name: 'Rohan Kapoor',
    role: 'Creative Director',
    city: 'Mumbai',
    hotelName: 'Kanchenjunga Tea Estate, Darjeeling',
    rating: 5,
    quote:
      'Transparent pricing, honest room availability, and zero clutter. Our family woke up to snow-capped Kanchenjunga peaks right from our sunroom bed.',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&q=85',
  },
  {
    id: 'test-3',
    name: 'Elena Vance',
    role: 'Editorial Photographer',
    city: 'Zurich',
    hotelName: 'Casa Avelon, South Goa',
    rating: 5,
    quote:
      'Every property on Stayora genuinely looks even more serene in person than in the photographs. Their 24/7 concierge arranged our coastal boat trip seamlessly.',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=240&q=85',
  },
]
