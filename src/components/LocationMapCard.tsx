import { useEffect, useRef } from 'react'
import { site } from '../content/site'

export function LocationMapCard() {
  const cardRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const card = cardRef.current
    if (!card || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        card.classList.add('is-visible')
        observer.disconnect()
      }
    }, { threshold: 0.25 })

    observer.observe(card)
    return () => observer.disconnect()
  }, [])

  return (
    <article className="location-map-card" ref={cardRef} aria-label="Oba’s Rest Hotel location and contact details">
      <div className="location-map-card__artwork">
        <svg className="location-map-card__svg" viewBox="0 75 1200 360" role="img" aria-labelledby="location-map-title location-map-description" preserveAspectRatio="xMidYMid meet">
          <title id="location-map-title">Illustrated route along Airport Road</title>
          <desc id="location-map-description">A gently winding road and a location marker for Oba’s Rest Hotel in Benin City.</desc>
          <rect y="75" width="1200" height="360" fill="#DCD5C7" />
          <path className="location-map-card__road-edge" d="M0 275 C170 275 250 150 420 150 S640 340 800 340 S1030 220 1200 220" fill="none" stroke="#899078" strokeWidth="94" strokeLinecap="round" />
          <path className="location-map-card__road" d="M0 275 C170 275 250 150 420 150 S640 340 800 340 S1030 220 1200 220" fill="none" stroke="#F3F0E7" strokeWidth="82" strokeLinecap="round" />
          <path className="location-map-card__route" d="M0 275 C170 275 250 150 420 150 S640 340 800 340 S1030 220 1200 220" fill="none" stroke="#596044" strokeWidth="4" strokeLinecap="round" strokeDasharray="2 18" />
          <g transform="translate(690 261)">
            <g className="location-map-card__pin-drop">
              <g className="location-map-card__pin-float">
                <path d="M0 54 C-10 38 -42 7 -42 -20 A42 42 0 1 1 42 -20 C42 7 10 38 0 54Z" fill="#343B2B" />
                <circle cy="-20" r="19" fill="#F3F0E7" />
                <circle cy="-20" r="8" fill="#596044" />
              </g>
            </g>
          </g>
        </svg>
        <div className="location-map-card__chip"><span aria-hidden="true" />Airport Road · Benin City</div>
      </div>

      <div className="location-map-card__details">
        <div className="location-map-card__identity">
          <h2>Oba’s Rest Hotel</h2>
          <address>Airport Road, Benin City, Edo State, Nigeria</address>
        </div>
        <a className="location-map-card__phone" href="tel:08163186622">08163186622</a>
        <a className="location-map-card__directions" href={site.maps.directionsUrl} target="_blank" rel="noopener noreferrer">
          View on Google Maps <span aria-hidden="true">↗</span>
        </a>
      </div>

      <details className="location-map-card__toggle">
        <summary>Show map</summary>
        <iframe
          className="location-map-card__frame"
          src={site.maps.embedUrl}
          title="Map showing the Airport Road area in Benin City"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </details>
    </article>
  )
}
