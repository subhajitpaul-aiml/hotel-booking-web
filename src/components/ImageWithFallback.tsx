import React, { useState } from 'react'

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackLabel?: string
}

const FALLBACK_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0F2138"/><stop offset="100%" stop-color="#23426B"/></linearGradient></defs><rect width="800" height="600" fill="url(#g)"/><path d="M320 420V270C320 225.8 355.8 190 400 190C444.2 190 480 225.8 480 270V420" fill="none" stroke="#C5A059" stroke-width="6"/><path d="M355 420V290C355 265.1 375.1 245 400 245C424.9 245 445 265.1 445 290V420" fill="none" stroke="#FAF8F5" stroke-width="4" opacity="0.7"/></svg>`
  )

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
  ...rest
}) => {
  const [errored, setErrored] = useState(false)

  return (
    <img
      src={errored || !src ? FALLBACK_SVG : src}
      alt={alt || fallbackLabel || 'Stayora hospitality'}
      onError={() => setErrored(true)}
      loading="lazy"
      className={className}
      {...rest}
    />
  )
}
