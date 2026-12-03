import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { ContentContainer } from '../components/ContentContainer'
import { PageIntro } from '../components/PageIntro'
import { SectionHeading } from '../components/SectionHeading'
import { site } from '../content/site'

export function LocationPage() {
  const mapIllustrationRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const illustration = mapIllustrationRef.current
    if (!illustration || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        illustration.classList.add('is-visible')
        observer.disconnect()
      }
    }, { threshold: 0.25 })

    observer.observe(illustration)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <PageIntro
        eyebrow="Find us"
        title="Location & Contact"
        description="Contact reception for booking enquiries and directions to Oba’s Rest Hotel."
      />
      <section className="contact-section section-space" id="enquiry">
        <ContentContainer className="contact-grid">
          <div className="contact-grid__intro">
            <SectionHeading eyebrow="Get in touch" title="Speak with reception" description="Reception checks room availability and confirms every booking." />
            <p className="booking-note booking-note--light">A request or enquiry is not a confirmed reservation.</p>
          </div>
          <div className="contact-card">
            <a className="enquiry-link enquiry-link--primary contact-card__action" href="tel:08163186622">
              Contact reception <span aria-hidden="true">↗</span>
            </a>
            <a className="enquiry-link enquiry-link--quiet contact-card__action" href="https://wa.me/2348163186622" aria-label="Open WhatsApp chat with reception">
              Contact reception on WhatsApp <span aria-hidden="true">↗</span>
            </a>
            <p className="contact-card__hint">WhatsApp will open with reception. No message is sent until you choose to send one.</p>
          </div>
        </ContentContainer>
        <ContentContainer className="contact-map">
          <div className="contact-map__illustration" ref={mapIllustrationRef}>
            <svg className="contact-map__art" viewBox="0 0 1200 440" role="img" aria-labelledby="contact-map-title contact-map-desc" preserveAspectRatio="none">
              <title id="contact-map-title">Illustrated route along Airport Road</title>
              <desc id="contact-map-desc">A winding road with a location pin, labelled Airport Road, Benin City.</desc>
              <rect width="1200" height="440" rx="24" fill="#DCD5C7" />
              <g className="contact-map__chip">
                <rect x="34" y="30" width="310" height="54" rx="27" fill="#F3F0E7" />
                <circle cx="62" cy="57" r="6" fill="#596044" />
                <text x="82" y="64">Airport Road · Benin City</text>
              </g>
              <path d="M-20 244 C170 244 204 102 390 102 S610 340 790 340 S990 162 1220 162 L1220 238 C990 238 970 416 790 416 S580 178 390 178 S170 320 -20 320 Z" fill="#F3F0E7" />
              <path d="M-20 244 C170 244 204 102 390 102 S610 340 790 340 S990 162 1220 162" fill="none" stroke="#899078" strokeWidth="5" strokeLinecap="round" />
              <path d="M-20 320 C170 320 204 178 390 178 S610 416 790 416 S990 238 1220 238" fill="none" stroke="#899078" strokeWidth="5" strokeLinecap="round" />
              <path className="contact-map__route" d="M-20 282 C170 282 204 140 390 140 S610 378 790 378 S990 200 1220 200" fill="none" stroke="#596044" strokeWidth="4" strokeLinecap="round" strokeDasharray="2 17" />
              <g className="contact-map__pin-drop" transform="translate(790 330)">
                <g className="contact-map__pin-float">
                  <path d="M0 48 C-8 35 -37 5 -37 -18 A37 37 0 1 1 37 -18 C37 5 8 35 0 48Z" fill="#343B2B" />
                  <circle cy="-18" r="17" fill="#F3F0E7" />
                  <circle cy="-18" r="7" fill="#596044" />
                </g>
              </g>
            </svg>
          </div>
          <div className="contact-map__details">
            <div className="contact-map__detail">
              <span className="contact-card__label">Address</span>
              <address>Airport Road<br />Benin City, Edo State, Nigeria</address>
            </div>
            <div className="contact-map__detail">
              <span className="contact-card__label">Phone</span>
              <a href="tel:08163186622">08163186622</a>
            </div>
            <a className="enquiry-link enquiry-link--quiet contact-map__link" href={site.maps.directionsUrl} target="_blank" rel="noopener noreferrer">
              View on Google Maps <span aria-hidden="true">↗</span>
            </a>
          </div>
          <details className="contact-map__toggle">
            <summary>Show map</summary>
            <iframe
              className="contact-map__frame"
              src={site.maps.embedUrl}
              title="Map showing the Airport Road area in Benin City"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </details>
        </ContentContainer>
      </section>
      <section className="contact-followup">
        <ContentContainer className="contact-followup__inner">
          <p>Want to learn about room types first?</p>
          <Link className="text-link text-link--dark" to="/rooms">Explore rooms <span aria-hidden="true">→</span></Link>
        </ContentContainer>
      </section>
    </>
  )
}
