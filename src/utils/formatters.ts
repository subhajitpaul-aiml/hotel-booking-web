export type CurrencyCode = 'INR' | 'USD'

export const TODAY_ISO = new Date().toISOString().split('T')[0]
export const CURRENT_YEAR = new Date().getFullYear()

export function formatPrice(amountInInr: number, currency: CurrencyCode = 'INR'): string {
  if (currency === 'USD') {
    const usd = Math.round(amountInInr / 84)
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(usd)
  }

  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amountInInr)
}

export function calculateNights(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 1
  const start = new Date(checkIn)
  const end = new Date(checkOut)
  const diffMs = end.getTime() - start.getTime()
  const nights = Math.round(diffMs / (1000 * 60 * 60 * 24))
  return nights > 0 ? nights : 1
}

export function getDefaultDates(): { checkIn: string; checkOut: string } {
  const today = new Date()
  const inDate = new Date(today)
  inDate.setDate(today.getDate() + 7)
  const outDate = new Date(today)
  outDate.setDate(today.getDate() + 10)

  const formatIso = (d: Date) => d.toISOString().split('T')[0]
  return {
    checkIn: formatIso(inDate),
    checkOut: formatIso(outDate),
  }
}

export function formatDisplayDate(isoDate: string): string {
  if (!isoDate) return 'Select date'
  const date = new Date(isoDate + 'T00:00:00')
  if (Number.isNaN(date.getTime())) return isoDate
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}
