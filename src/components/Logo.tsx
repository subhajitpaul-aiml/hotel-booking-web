import React from 'react'

interface LogoProps {
  variant?: 'dark' | 'light'
  size?: 'sm' | 'md'
}

export const Logo: React.FC<LogoProps> = ({ variant = 'dark', size = 'md' }) => {
  const isLight = variant === 'light'
  const iconDim = size === 'sm' ? 'h-8 w-8' : 'h-9 w-9'
  const textSize = size === 'sm' ? 'text-xl' : 'text-[22px]'

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${iconDim} rounded-xl flex items-center justify-center transition-transform duration-300 ${
          isLight
            ? 'bg-white/10 border border-[#C5A059]/45 backdrop-blur-sm'
            : 'bg-[#0F2138] border border-[#C5A059]/35 shadow-sm'
        }`}
      >
        <svg viewBox="0 0 36 36" className="w-5 h-5" fill="none" aria-hidden="true">
          <path
            d="M8 29V16.5C8 10.701 12.477 6 18 6C23.523 6 28 10.701 28 16.5V29"
            stroke="#C5A059"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <path
            d="M13 29V18.5C13 15.462 15.239 13 18 13C20.761 13 23 15.462 23 18.5V29"
            stroke="#FAF8F5"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="18" cy="9.5" r="1.4" fill="#C5A059" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-bold tracking-tight ${textSize} ${
            isLight ? 'text-white' : 'text-[#0F2138]'
          }`}
        >
          Stay<span className="text-[#C5A059]">ora</span>
        </span>
        <span
          className={`text-[9px] uppercase tracking-[0.22em] font-medium mt-0.5 ${
            isLight ? 'text-white/65' : 'text-[#5A6778]'
          }`}
        >
          Curated Stays
        </span>
      </div>
    </div>
  )
}
