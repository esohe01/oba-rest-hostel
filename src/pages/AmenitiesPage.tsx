import { useEffect } from 'react'
import { ContentContainer } from '../components/ContentContainer'
import { EnquiryLink } from '../components/EnquiryLink'
import { SectionHeading } from '../components/SectionHeading'
import amenitiesBanner from '../assets/images/amenities-guest-banner.png'

const facilities = [
  { title: '24-hour power', detail: 'Power is available throughout the day and night.', icon: 'power' },
  { title: 'Parking for every room', detail: 'Parking is available for every room.', icon: 'parking' },
  { title: 'Guest area', detail: 'A welcoming space to gather and relax during your stay.', icon: 'guest' },
  { title: 'Food and bar', detail: 'Enjoy continental and intercontinental dishes prepared by the hotel’s culinary team.', icon: 'dining' },
  { title: 'Swimming pool', detail: 'Take a refreshing pause and unwind by the water.', icon: 'pool' },
]

function FacilityIcon({ name }: { name: string }) {
  const shared = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.35, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }

  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" {...shared}>
      {name === 'power' && <><path d="M18 3 8 17h7l-1 12 10-15h-7l1-11Z" /></>}
      {name === 'parking' && <><path d="M6 23V12l2-5h16l2 5v11" /><path d="M6 16h20M10 23v3m12-3v3M11 12h10" /><circle cx="10" cy="19" r="1" /><circle cx="22" cy="19" r="1" /></>}
      {name === 'guest' && <><circle cx="12" cy="10" r="4" /><circle cx="22" cy="12" r="3" /><path d="M4 26c0-5 3-8 8-8s8 3 8 8m0-7c4 0 7 2 8 6" /></>}
      {name === 'dining' && <><path d="M8 4v9m-4-9v6a4 4 0 0 0 8 0V4m-4 9v15M22 4v24m0-24c4 3 5 8 5 13h-5" /></>}
      {name === 'pool' && <><path d="M4 11c3 0 3-3 6-3s3 3 6 3 3-3 6-3 3 3 6 3" /><path d="M4 18c3 0 3-3 6-3s3 3 6 3 3-3 6-3 3 3 6 3M4 25c3 0 3-3 6-3s3 3 6 3 3-3 6-3 3 3 6 3" /></>}
    </svg>
  )
}

export function AmenitiesPage() {
  useEffect(() => {
    document.title = 'Amenities & Guest Information | Oba’s Rest Hotel'
  }, [])

  return (
    <>
      <section className="amenities-hero" aria-labelledby="amenities-page-title">
        <img className="amenities-hero__image" src={amenitiesBanner} alt="" loading="lazy" decoding="async" />
        <div className="amenities-hero__shade" aria-hidden="true" />
        <div className="amenities-hero__copy">
          <p className="eyebrow">Your stay</p>
          <h1 id="amenities-page-title">Amenities &amp; Guest Information</h1>
          <p>Find confirmed facility information and contact reception about arrangements for your visit.</p>
        </div>
      </section>

      <section className="amenities-essentials section-space">
        <ContentContainer>
          <SectionHeading eyebrow="Confirmed facilities" title="The essentials" description="These are the facilities confirmed for the hotel." />
          <div className="facility-grid facility-grid--editorial amenities-facility-grid">
            {facilities.map((facility) => (
              <article className="facility-card amenities-facility-card" key={facility.title}>
                <span className="amenities-facility-card__icon"><FacilityIcon name={facility.icon} /></span>
                <h3>{facility.title}</h3>
                <p>{facility.detail}</p>
              </article>
            ))}
          </div>
        </ContentContainer>
      </section>

      <section className="guest-info section-space">
        <ContentContainer className="guest-info__grid">
          <SectionHeading eyebrow="Before you arrive" title="Guest information" description="Plan your arrival and stay at Oba’s Rest Hotel." />
          <div className="guest-info__details amenities-guest-details">
            <article className="amenities-time-card">
              <p>Check-in</p>
              <h3>From 2:00 PM</h3>
              <span>Early arrival is subject to reception approval.</span>
            </article>
            <article className="amenities-time-card">
              <p>Check-out</p>
              <h3>By 12:00 PM</h3>
              <span>Late departure is subject to reception approval.</span>
            </article>
            <details className="amenities-rules">
              <summary>House rules</summary>
              <div className="amenities-rules__content">
                <p>Please present valid identification at check-in, respect other guests and hotel property, and follow reception procedures for visitors. Register additional guests with reception and report lost keys or property damage. Illegal activity and disruptive behaviour are not permitted. Smoking is permitted only in designated areas where provided.</p>
              </div>
            </details>
          </div>
        </ContentContainer>
      </section>

      <section className="faq-section section-space">
        <ContentContainer>
          <SectionHeading eyebrow="Common questions" title="Frequently asked questions" description="For details that depend on your visit, reception can give you the current information." />
          <div className="faq-list">
            <details><summary>Is power available throughout the day and night?</summary><p>Yes. The hotel has 24-hour power.</p></details>
            <details><summary>Is parking available?</summary><p>Parking is available for every room.</p></details>
            <details><summary>What are the arrival and departure times?</summary><p>Check-in is from 2:00 PM and check-out is by 12:00 PM. Early arrival and late departure are subject to reception approval.</p></details>
            <details><summary>What should I know about the house rules?</summary><p>Please present valid identification at check-in, respect other guests and hotel property, and follow reception procedures for visitors. Register additional guests with reception and report lost keys or property damage. Illegal activity and disruptive behaviour are not permitted. Smoking is permitted only in designated areas where provided.</p></details>
            <details><summary>Can I confirm a room for my dates here?</summary><p>Reception checks availability and confirms every booking. Please contact reception with your dates and preferred room category.</p></details>
          </div>
        </ContentContainer>
      </section>
      <section className="page-disclaimer">
        <ContentContainer className="page-disclaimer__inner"><p>Contact reception if you need help planning your stay.</p><EnquiryLink appearance="quiet">Contact reception</EnquiryLink></ContentContainer>
      </section>
    </>
  )
}
