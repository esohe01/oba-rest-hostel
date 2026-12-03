import { useEffect, useRef, useState, ViewTransition } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import { ContentContainer } from '../components/ContentContainer'
import { getRoomBookingUrl, roomCategories } from '../data/rooms'
import roomsBannerImage from '../assets/images/rooms-suite-banner-optimized.jpg'

const roomNavLabels: Record<string, string> = {
  'junior-suite': 'Junior',
  'executive-suite': 'Executive',
  'presidential-suite': 'Presidential',
  penthouse: 'Penthouse',
}

export function RoomsPage() {
  const { category: categorySlug } = useParams()
  const listingRef = useRef<HTMLDivElement>(null)
  const legacyCategory = roomCategories.find((room) => room.slug === categorySlug)

  useEffect(() => {
    const listing = listingRef.current
    if (!listing || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const supportsScrollAnimations = CSS.supports('animation-timeline: view(block)')
      && CSS.supports('animation-range: entry 0% exit 100%')
    if (supportsScrollAnimations) return

    const hero = listing.querySelector<HTMLElement>('.rooms-page-hero')
    const suites = Array.from(listing.querySelectorAll<HTMLElement>('.room-suite'))
    if (!hero || suites.length === 0) return

    listing.classList.add('rooms-page-listing--js-scroll')
    let frame = 0

    const updateProgress = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const heroRect = hero.getBoundingClientRect()
        const heroProgress = Math.max(0, Math.min(1, -heroRect.top / heroRect.height))
        listing.style.setProperty('--rooms-hero-image-opacity', (1 - heroProgress).toFixed(4))
        listing.style.setProperty('--rooms-hero-image-transform', `translate3d(0, ${(-heroProgress * 30).toFixed(2)}%, 0) scale(${(1 + heroProgress * .08).toFixed(4)})`)
        listing.style.setProperty('--rooms-hero-copy-opacity', Math.max(0, 1 - heroProgress * 1.47).toFixed(4))
        listing.style.setProperty('--rooms-hero-copy-transform', `translate3d(0, ${(-heroProgress * 2).toFixed(2)}rem, 0)`)

        suites.forEach((suite, index) => {
          const rect = suite.getBoundingClientRect()
          const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)))
          const staggeredProgress = Math.max(0, Math.min(1, progress - index * .025))
          const reveal = staggeredProgress < .18
            ? staggeredProgress / .18
            : staggeredProgress > .82
              ? (1 - staggeredProgress) / .18
              : 1
          const parallax = (progress - .5) * -8
          const scale = 1.02 + (1 - Math.abs(progress - .5) * 2) * .045
          suite.style.setProperty('--rooms-suite-progress', Math.max(0, Math.min(1, reveal)).toFixed(4))
          suite.style.setProperty('--rooms-suite-offset', `${((1 - reveal) * 40).toFixed(2)}px`)
          suite.style.setProperty('--rooms-suite-image-y', `${parallax.toFixed(2)}%`)
          suite.style.setProperty('--rooms-suite-image-scale', scale.toFixed(4))
        })
      })
    }

    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
      listing.classList.remove('rooms-page-listing--js-scroll')
    }
  }, [categorySlug])

  if (categorySlug) {
    return <Navigate to={legacyCategory ? `/rooms#${legacyCategory.slug}` : '/rooms'} replace />
  }

  return (
    <div className="rooms-page-listing" ref={listingRef}>
      <section className="rooms-page-hero" aria-labelledby="rooms-page-title">
        <img
          className="rooms-page-hero__image"
          src={roomsBannerImage}
          alt=""
          width={600}
          height={448}
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
        <div className="rooms-page-hero__shade" aria-hidden="true" />
        <div className="rooms-page-hero__copy">
          <h1 id="rooms-page-title">Rooms &amp; Suites</h1>
          <p>Explore four room categories at Oba’s Rest Hotel.</p>
        </div>
      </section>

      <nav className="room-suite-nav" aria-label="Jump to a room category">
        <ContentContainer className="room-suite-nav__inner">
          {roomCategories.map((room) => (
            <Link className="room-suite-nav__chip" to={`/rooms#${room.slug}`} key={room.slug}>
              {roomNavLabels[room.slug]}
            </Link>
          ))}
        </ContentContainer>
      </nav>

      <div className="room-suite-list">
        {roomCategories.map((category, index) => (
          <RoomSuiteSection category={category} index={index} key={category.slug} />
        ))}
      </div>
    </div>
  )
}

function RoomSuiteSection({ category, index }: { category: (typeof roomCategories)[number]; index: number }) {
  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const activeImage = category.gallery[activeImageIndex]

  return (
    <section
      className={`room-suite room-suite--${category.slug}${index % 2 ? ' room-suite--reverse' : ''}`}
      id={category.slug}
      aria-labelledby={`room-detail-title-${category.slug}`}
    >
      <ContentContainer>
        <div className="room-detail__layout">
          <div className="room-gallery room-suite__gallery">
            <figure className="room-gallery__main">
              <ViewTransition name={`room-image-${category.slug}`}>
                <img src={activeImage.src} alt={activeImage.alt} loading="lazy" decoding="async" />
              </ViewTransition>
              <figcaption>{activeImage.label}</figcaption>
            </figure>
            <div className="room-gallery__thumbs" role="group" aria-label={`${category.name} image gallery`}>
              {category.gallery.map((image, imageIndex) => (
                <button
                  className={`room-gallery__thumb${activeImageIndex === imageIndex ? ' is-active' : ''}`}
                  type="button"
                  key={`${category.slug}-${image.label}`}
                  onClick={() => setActiveImageIndex(imageIndex)}
                  aria-label={`Show ${category.name} image ${imageIndex + 1}`}
                  aria-pressed={activeImageIndex === imageIndex}
                >
                  <img src={image.src} alt="" loading="lazy" decoding="async" />
                </button>
              ))}
            </div>
          </div>
          <div className="room-detail__copy room-suite__copy">
            <p className="eyebrow">Room category</p>
            <h2 id={`room-detail-title-${category.slug}`}>{category.name}</h2>
            <p className="room-detail__description">{category.description}</p>
            <dl className="room-detail__facts">
              <div><dt>Bed size</dt><dd>{category.bedSize}</dd></div>
              <div><dt>Price per night</dt><dd>{category.priceRange}</dd></div>
            </dl>
            <a className="enquiry-link enquiry-link--primary room-detail__book" href={getRoomBookingUrl(category.name)} target="_blank" rel="noreferrer">
              Book a Room <span aria-hidden="true">↗</span>
            </a>
            <p className="room-detail__booking-note">This opens WhatsApp with an enquiry for the {category.name}. Reception checks availability and confirms every booking. No message is sent until you choose to send it.</p>
          </div>
        </div>
      </ContentContainer>
    </section>
  )
}
