import { ContentContainer } from '../components/ContentContainer'
import { EnquiryLink } from '../components/EnquiryLink'
import { PageIntro } from '../components/PageIntro'
import { SectionHeading } from '../components/SectionHeading'

const facilities = [
  { number: '01', title: '24-hour power', detail: 'Power is available throughout the day and night.' },
  { number: '02', title: 'Parking for every room', detail: 'Parking is available for every room.' },
  { number: '03', title: 'Guest area', detail: 'A welcoming space to gather and relax during your stay.' },
  { number: '04', title: 'Food and bar', detail: 'Enjoy continental and intercontinental dishes prepared by the hotel’s culinary team.' },
  { number: '05', title: 'Swimming pool', detail: 'Take a refreshing pause and unwind by the water.' },
]

export function AmenitiesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Your stay"
        title="Amenities & Guest Information"
        description="Find confirmed facility information and contact reception about arrangements for your visit."
      />
      <section className="section-space">
        <ContentContainer>
          <SectionHeading eyebrow="Confirmed facilities" title="The essentials" description="These are the facilities confirmed for the hotel." />
          <div className="facility-grid facility-grid--editorial">
            {facilities.map((facility) => (
              <article className="facility-card" key={facility.number}>
                <span className="facility-card__number">{facility.number}</span>
                <span className="facility-card__symbol" aria-hidden="true">✳</span>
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
          <div className="guest-info__details">
            <div><h3>Check-in</h3><p>From 2:00 PM. Early arrival is subject to reception approval.</p></div>
            <div><h3>Check-out</h3><p>By 12:00 PM. Late departure is subject to reception approval.</p></div>
            <div><h3>House rules</h3><p>Please present valid identification at check-in, respect other guests and hotel property, and follow reception procedures for visitors. Register additional guests with reception and report lost keys or property damage. Illegal activity and disruptive behaviour are not permitted. Smoking is permitted only in designated areas where provided.</p></div>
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
