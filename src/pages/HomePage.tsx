import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { ContentContainer } from '../components/ContentContainer'
import { CountUpNumber } from '../components/CountUpNumber'
import { EnquiryLink } from '../components/EnquiryLink'
import { FoodBarCard } from '../components/FoodBarCard'
import { IllustrativeImageSlot } from '../components/IllustrativeImageSlot'
import heroImage from '../assets/images/hero.jpg'
import juniorSuiteImage from '../assets/images/junior-suite.jpg'
import standardSuiteImage from '../assets/images/standard-executive-suite.jpg'
import premiumSuiteImage from '../assets/images/penthouse-presidential-suite.jpg'
import penthouseSuiteImage from '../assets/images/penthouse-suite.jpg'
import swimmingPoolImage from '../assets/images/swimming-pool-concept.jpg'
import foodBarSeatingImage from '../assets/images/food-bar-seating.jpg'
import foodBarCounterImage from '../assets/images/food-bar-counter.jpg'
import foodBarLoungeImage from '../assets/images/food-bar-lounge.jpg'
import guestAreaImage from '../assets/images/guest-area-lobby.png'

const roomTypes = [
  { name: 'Junior Suite', image: juniorSuiteImage },
  { name: 'Suite', detail: 'Standard / Executive Suite', image: standardSuiteImage },
  { name: 'Penthouse Suite', image: penthouseSuiteImage },
  { name: 'Presidential Suite', image: premiumSuiteImage },
]

const foodBarCards = [
  { image: foodBarSeatingImage, alt: 'Illustrative dining and seating area with tables, upholstered chairs and warm lighting.' },
  { image: foodBarCounterImage, alt: 'Illustrative bar interior with a copper-toned counter and surrounding dining seats.' },
  { image: foodBarLoungeImage, alt: 'Illustrative hotel lounge with patterned seating, tables and warm neutral finishes.' },
]

export function HomePage() {
  const [activeRoom, setActiveRoom] = useState(0)
  const roomItems = useRef<Array<HTMLLIElement | null>>([])
  const roomSection = useRef<HTMLElement>(null)

  useEffect(() => {
    let frame = 0
    const updateActiveRoom = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const section = roomSection.current
        if (!section) return
        const sectionBounds = section.getBoundingClientRect()
        if (sectionBounds.bottom <= 0 || sectionBounds.top >= window.innerHeight) return

        const focusLine = window.innerHeight * 0.5
        let closestIndex = activeRoom
        let closestDistance = Number.POSITIVE_INFINITY
        roomItems.current.forEach((item, index) => {
          if (!item) return
          const bounds = item.getBoundingClientRect()
          const distance = Math.abs(bounds.top + bounds.height / 2 - focusLine)
          if (distance < closestDistance) {
            closestDistance = distance
            closestIndex = index
          }
        })
        setActiveRoom((current) => current === closestIndex ? current : closestIndex)
      })
    }

    updateActiveRoom()
    window.addEventListener('scroll', updateActiveRoom, { passive: true })
    window.addEventListener('resize', updateActiveRoom)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', updateActiveRoom)
      window.removeEventListener('resize', updateActiveRoom)
    }
  }, [])

  return (
    <div className="homepage">
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-hero__visual">
          <IllustrativeImageSlot
            title="Hotel reception"
            variant="lobby"
            src={heroImage}
            alt="Illustrative concept of a hotel reception with warm wood walls, a stone counter and pendant lights; not an actual hotel photograph."
            priority
            showCaption={false}
          />
        </div>
        <ContentContainer className="home-hero__grid">
          <div className="home-hero__copy">
            <p className="home-hero__location">Airport Road <span aria-hidden="true">·</span> Benin City</p>
            <h1 id="home-title"><span>OBA’S REST HOTEL</span></h1>
            <p className="home-hero__description">A calm, welcoming stay in Benin City.</p>
            <div className="home-hero__actions">
              <a className="home-hero__explore" href="#home-rooms">Explore rooms <span aria-hidden="true">↓</span></a>
            </div>
            <p className="home-hero__assurance">A request is not a confirmed booking. Reception checks availability and confirms every booking.</p>
          </div>
          <a className="home-hero__scroll" href="#home-welcome" aria-label="Scroll to discover the hotel">
            <span>Discover Oba’s Rest</span><span aria-hidden="true">↓</span>
          </a>
        </ContentContainer>
      </section>

      <section id="home-welcome" className="home-welcome">
        <ContentContainer className="home-welcome__layout">
          <p className="home-welcome__index" data-home-reveal="eyebrow">01 <span>—</span> A warm welcome</p>
          <h2 data-home-reveal="headline">A calm place to settle into Benin City.</h2>
          <div className="home-welcome__copy" data-home-reveal="copy">
            <p>At Oba’s Rest Hotel, a warm welcome and a calm atmosphere set the tone for your time in Benin City.</p>
            <Link className="home-welcome__link" to="/amenities">What to know before you arrive <span aria-hidden="true">↗</span></Link>
          </div>
        </ContentContainer>
      </section>

      <section id="home-rooms" className="home-rooms" aria-labelledby="home-rooms-title" ref={roomSection}>
        <ContentContainer>
          <div className="home-rooms__heading">
            <div>
              <p className="home-rooms__eyebrow" data-home-reveal="eyebrow">02 <span>—</span> Rooms & suites</p>
              <h2 id="home-rooms-title" data-home-reveal="headline">Find the room category for your stay.</h2>
            </div>
            <p data-home-reveal="copy">Explore four room categories, from Junior Suite to Presidential Suite. The room images are illustrative concepts, not photographs of Oba’s Rest Hotel.</p>
          </div>

          <div className="home-rooms__story">
            <figure className="home-rooms__visual" aria-hidden="true" data-home-reveal="image">
              <div className="home-rooms__image-stack">
                {roomTypes.map((room, index) => (
                  <img
                    key={room.name}
                    className={`home-rooms__image${activeRoom === index ? ' is-active' : ''}`}
                    src={room.image}
                    alt=""
                    loading={index === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                ))}
              </div>
              <figcaption><span>Illustrative concepts · Not hotel photographs</span><span>0{activeRoom + 1} / 04</span></figcaption>
            </figure>

            <ol className="home-room-list">
              {roomTypes.map((room, index) => (
                <li
                  className={`home-room-list__item${activeRoom === index ? ' is-active' : ''}`}
                  key={room.name}
                  data-room-index={index}
                  ref={(element) => { roomItems.current[index] = element }}
                  data-home-reveal="room"
                  data-home-reveal-index={index}
                  onFocus={() => setActiveRoom(index)}
                >
                  <span className="home-room-list__number">0{index + 1}</span>
                  <Link to="/rooms" aria-label={`Explore ${room.name}${room.detail ? `, ${room.detail}` : ''}`}>
                    <span className="home-room-list__name">{room.name}</span>
                    {room.detail && <span className="home-room-list__detail">{room.detail}</span>}
                    <span className="home-room-list__action">Explore category <span aria-hidden="true">↗</span></span>
                  </Link>
                  <img className="home-room-list__thumbnail" src={room.image} alt="" loading="lazy" decoding="async" />
                </li>
              ))}
            </ol>
          </div>
          <Link className="home-rooms__all-link" to="/rooms">View rooms & suites <span aria-hidden="true">↗</span></Link>
        </ContentContainer>
      </section>

      <section id="home-guest-area" className="home-facility-story home-facility-story--guest" aria-labelledby="guest-area-title">
        <ContentContainer className="home-facility-story__layout">
          <div className="home-facility-story__copy">
            <p className="home-facility-story__eyebrow" data-home-reveal="eyebrow">03 <span>—</span> Guest area</p>
            <h2 id="guest-area-title" data-home-reveal="headline">A place to gather, pause and feel at ease.</h2>
            <p data-home-reveal="copy">Settle into a warm, welcoming guest area, a comfortable place to gather, pause and enjoy a calm moment during your stay.</p>
          </div>
          <figure className="facility-visual facility-visual--guest" data-home-reveal="image">
            <img className="facility-visual__image" src={guestAreaImage} alt="Illustrative hotel lobby with reception desk, lounge seating and warm lighting." loading="lazy" decoding="async" />
            <figcaption className="facility-visual__status">Illustrative guest-area concept</figcaption>
          </figure>
        </ContentContainer>
      </section>

      <section id="home-food" className="home-facility-story home-facility-story--food" aria-labelledby="food-title">
        <ContentContainer className="home-facility-story__layout home-facility-story__layout--reverse">
          <div className="food-gallery-wrap">
            <div className="food-card-row" role="group" aria-label="Illustrative food and bar concepts">
              {foodBarCards.map((card, index) => (
                <FoodBarCard key={card.alt} image={card.image} alt={card.alt} revealIndex={index} featured={index === 1} />
              ))}
            </div>
            <p className="food-gallery__disclosure">Illustrative concepts · Not photographs of Oba’s Rest Hotel</p>
          </div>
          <div className="home-facility-story__copy">
            <p className="home-facility-story__eyebrow" data-home-reveal="eyebrow">04 <span>—</span> Food & bar</p>
            <h2 id="food-title" data-home-reveal="headline">Food and bar at Oba’s Rest.</h2>
            <p data-home-reveal="copy">Enjoy delicious continental and intercontinental dishes prepared by our professional culinary team. At Oba’s Rest, every meal comes with a warm welcome fit for royalty.</p>
          </div>
        </ContentContainer>
      </section>

      <section id="home-pool" className="home-pool" aria-labelledby="pool-title">
        <ContentContainer className="home-pool__layout">
          <div className="home-pool__copy">
            <p className="home-facility-story__eyebrow" data-home-reveal="eyebrow">05 <span>—</span> Swimming pool</p>
            <h2 id="pool-title" data-home-reveal="headline">A quieter moment by the water.</h2>
            <p data-home-reveal="copy">Take a refreshing pause in the swimming pool, a peaceful place to unwind and enjoy an unhurried moment during your stay.</p>
          </div>
          <figure className="facility-visual facility-visual--pool" data-home-reveal="image">
            <img className="facility-visual__image" src={swimmingPoolImage} alt="Illustrative concept of an outdoor swimming pool with palm trees, poolside loungers, and hotel buildings." loading="lazy" decoding="async" />
            <span className="facility-visual__status">Illustrative concept · Not a photograph of Oba’s Rest Hotel</span>
          </figure>
        </ContentContainer>
      </section>

      <section className="home-essentials" aria-labelledby="home-essentials-title">
        <ContentContainer className="home-essentials__layout">
          <div className="home-essentials__intro">
            <p className="home-essentials__eyebrow" data-home-reveal="eyebrow">06 <span>—</span> The essentials</p>
            <h2 id="home-essentials-title" data-home-reveal="headline">The essentials for a more settled stay.</h2>
            <Link data-home-reveal="copy" to="/amenities">See guest information <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="home-essentials__facts">
            <div className="home-essential" data-home-reveal="room" data-home-reveal-index="0">
              <CountUpNumber value={24} className="home-essential__number" accessibleText="24 hours of electricity" suffix="" />
              <div><h3>Hours · electricity</h3><p>Power is available throughout the day and night.</p></div>
            </div>
            <div className="home-essential" data-home-reveal="room" data-home-reveal-index="1">
              <span className="home-essential__number" aria-hidden="true">—</span>
              <div><h3>Parking for every room</h3><p>Parking is available for every room.</p></div>
            </div>
          </div>
        </ContentContainer>
      </section>

      <section className="home-contact" aria-labelledby="home-contact-title">
        <ContentContainer className="home-contact__layout">
          <div className="home-contact__location">
            <p className="home-contact__eyebrow" data-home-reveal="eyebrow">07 <span>—</span> Find us</p>
            <address data-home-reveal="headline">Airport Road<br />Benin City, Edo State<br />Nigeria</address>
            <Link data-home-reveal="copy" to="/contact">Location & contact details <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="home-contact__invitation">
            <p className="home-contact__eyebrow" data-home-reveal="eyebrow">Your stay starts with a conversation</p>
            <h2 id="home-contact-title" data-home-reveal="headline">Speak with reception.</h2>
            <p data-home-reveal="copy">Ask about room categories, rates, availability or arrangements for your visit. Reception checks availability and confirms every booking.</p>
            <div className="home-contact__actions" data-home-reveal="copy">
              <EnquiryLink openChat>Make an enquiry</EnquiryLink>
              <a href="tel:08163186622">Call reception <span aria-hidden="true">↗</span></a>
              <a href="https://wa.me/2348163186622" aria-label="Open WhatsApp chat with reception">WhatsApp <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </ContentContainer>
      </section>
    </div>
  )
}
