import { ContentContainer } from '../components/ContentContainer'
import { EnquiryLink } from '../components/EnquiryLink'
import { PageIntro } from '../components/PageIntro'
import { SectionHeading } from '../components/SectionHeading'

const facilities = [
  { number: '01', title: '24-hour power', detail: 'Power is available throughout the day and night.' },
  { number: '02', title: 'Parking for every room', detail: 'Parking is available for every room.' },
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
      <section className="page-disclaimer">
        <ContentContainer><p>Guest-area, food-and-bar, and swimming-pool images elsewhere on this site are illustrative concepts only. Management has not confirmed whether these facilities are available at the hotel.</p></ContentContainer>
      </section>
      <section className="guest-info section-space">
        <ContentContainer className="guest-info__grid">
          <SectionHeading eyebrow="Before you arrive" title="Guest information" description="The details below are proposed samples for management review, not approved hotel policies." />
          <div className="guest-info__details">
            <div><h3>Proposed check-in</h3><p>2:00 PM sample time. Early arrival would require reception approval.</p></div>
            <div><h3>Proposed check-out</h3><p>12:00 PM sample time. Late departure would require reception approval.</p></div>
            <div><h3>Proposed house rules</h3><p>Sample rules for review: valid identification at check-in; respect other occupants and hotel property; no illegal or disruptive activity; visitors follow reception procedures; additional guests register with reception; report lost keys or property damage. Smoking only in designated areas, if provided.</p></div>
          </div>
        </ContentContainer>
      </section>
      <section className="faq-section section-space">
        <ContentContainer>
          <SectionHeading eyebrow="Common questions" title="Frequently asked questions" description="For details that depend on your visit, reception can give you the current information." />
          <div className="faq-list">
            <details><summary>Is power available throughout the day and night?</summary><p>Yes. The hotel has 24-hour power.</p></details>
            <details><summary>Is parking available?</summary><p>Parking is available for every room.</p></details>
            <details><summary>What are the proposed arrival and departure times?</summary><p>For design review only: proposed check-in is 2:00 PM and check-out is 12:00 PM. These times are not approved policy. Early check-in and late check-out would require reception approval.</p></details>
            <details><summary>Are these house rules approved?</summary><p>No. The house rules shown are sample proposals and require management approval before they can be presented as hotel policy.</p></details>
            <details><summary>Can I confirm a room for my dates here?</summary><p>Reception checks availability and confirms every booking. Please contact reception with your dates and preferred room category.</p></details>
          </div>
        </ContentContainer>
      </section>
      <section className="page-disclaimer">
        <ContentContainer className="page-disclaimer__inner"><p>Only confirmed hotel information is listed here. Contact reception with questions about other facilities or policies.</p><EnquiryLink appearance="quiet">Contact reception</EnquiryLink></ContentContainer>
      </section>
    </>
  )
}
