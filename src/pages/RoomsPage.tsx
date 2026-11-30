import { ContentContainer } from '../components/ContentContainer'
import { EnquiryLink } from '../components/EnquiryLink'
import { IllustrativeImageSlot } from '../components/IllustrativeImageSlot'
import { PageIntro } from '../components/PageIntro'
import { SectionHeading } from '../components/SectionHeading'
import juniorSuiteImage from '../assets/images/junior-suite.jpg'
import standardSuiteImage from '../assets/images/standard-executive-suite.jpg'
import premiumSuiteImage from '../assets/images/penthouse-presidential-suite.jpg'
import penthouseSuiteImage from '../assets/images/penthouse-suite.jpg'

const roomTypes: Array<{ id: string; name: string; detail?: string; sampleRate: string; sampleSpec: string; variant: 'junior' | 'suite' | 'premium'; image: string; alt: string; objectPosition?: string; presentation?: string }> = [
  { id: 'junior-suite', name: 'Junior Suite', sampleRate: '₦30,000–₦50,000 per night', sampleSpec: 'Proposed: 1 king-size bed · Up to 2 guests', variant: 'junior', image: juniorSuiteImage, alt: 'Illustrative hotel room with a bed, upholstered headboard, bedside lamps and wood trim.' },
  { id: 'suite', name: 'Suite', detail: 'Standard / Executive Suite', sampleRate: 'Standard: ₦55,000–₦80,000 · Executive: ₦85,000–₦110,000 per night', sampleSpec: 'Proposed for each: 1 king-size bed · Up to 2 guests', variant: 'suite', image: standardSuiteImage, alt: 'Illustrative suite with a bed, lounge chair, side table, curtains and warm bedside lighting.' },
  { id: 'penthouse-suite', name: 'Penthouse Suite', sampleRate: '₦130,000–₦170,000 per night', sampleSpec: 'Proposed: 1 king-size bed · Up to 2 guests', variant: 'premium', image: penthouseSuiteImage, alt: 'Illustrative penthouse suite bedroom with city-facing windows, warm lighting and neutral finishes.', presentation: 'room-card--penthouse' },
  { id: 'presidential-suite', name: 'Presidential Suite', sampleRate: '₦180,000–₦230,000 per night', sampleSpec: 'Proposed: 1 king-size bed · Up to 2 guests', variant: 'premium', image: premiumSuiteImage, alt: 'Illustrative premium suite with a bed, sitting area, textured walls and soft ceiling lighting.', objectPosition: '24% center', presentation: 'room-card--presidential' },
]

export function RoomsPage() {
  return (
    <>
      <PageIntro eyebrow="Stay" title="Rooms & Suites" description="Explore four room categories at Oba’s Rest Hotel, from the Junior Suite to the Presidential Suite." />
      <section className="rooms-editorial section-space">
        <ContentContainer>
          <SectionHeading eyebrow="Room categories" title="A room category for your stay" description="These room images are illustrative concepts, not photographs of Oba’s Rest Hotel." />
          <aside className="sample-content-note" aria-label="Sample room information notice"><strong>Sample content for design review</strong><span>Room rates and specifications below are proposals only and require management approval. Reception must verify rates and availability before any booking is confirmed.</span></aside>
          <div className="rooms-editorial__list">
            {roomTypes.map((room, index) => (
              <article id={room.id} className={`room-card rooms-editorial__row ${index % 2 ? 'rooms-editorial__row--reverse' : ''} ${room.presentation ?? ''}`} key={room.name}>
                <IllustrativeImageSlot title={room.name} variant={room.variant} src={room.image} alt={room.alt} objectPosition={room.objectPosition} compact showCaption={false} />
                <div className="room-card__body">
                  <span className="room-card__number">0{index + 1}</span>
                  <h3>{room.name}</h3>
                  {room.detail && <p className="room-card__variant">{room.detail}</p>}
                  <p className="room-card__sample-rate">{room.sampleRate}</p>
                  <p className="room-card__sample-spec">{room.sampleSpec}</p>
                </div>
              </article>
            ))}
          </div>
        </ContentContainer>
      </section>
      <section className="rate-band">
        <ContentContainer className="rate-band__inner">
          <div><p className="eyebrow">Proposed overall range</p><h2>₦30,000–₦230,000</h2><p>Sample pricing only. Management approval and reception verification are required before sharing rates with guests.</p></div>
          <EnquiryLink>Request a booking</EnquiryLink>
        </ContentContainer>
      </section>
      <section className="page-disclaimer">
        <ContentContainer><p>Room numbers have not been assigned to categories on this page. A request is not a confirmed booking; reception checks availability and confirms every booking.</p></ContentContainer>
      </section>
    </>
  )
}
