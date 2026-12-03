import { useState, ViewTransition } from 'react'
import { Link, useParams } from 'react-router'
import { ContentContainer } from '../components/ContentContainer'
import { PageIntro } from '../components/PageIntro'
import { roomCategories, getRoomBookingUrl } from '../data/rooms'
import roomsBannerImage from '../assets/images/rooms-suite-banner-optimized.jpg'

export function RoomsPage() {
  const { category: categorySlug } = useParams()
  const category = roomCategories.find((room) => room.slug === categorySlug)

  if (categorySlug && !category) {
    return <RoomsNotFound />
  }

  if (category) {
    return <RoomCategoryDetail key={category.slug} category={category} />
  }

  return (
    <>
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
      <section className="room-category-section section-space" aria-labelledby="room-category-title">
        <ContentContainer>
          <h2 id="room-category-title" className="visually-hidden">Choose a room category</h2>
          <div className="room-category-grid">
            {roomCategories.map((room) => (
              <Link className={`room-category-card room-category-card--${room.slug}`} to={`/rooms/${room.slug}`} key={room.slug}>
                <ViewTransition name={`room-image-${room.slug}`}>
                  <img src={room.gallery[0].src} alt={room.gallery[0].alt} loading="lazy" decoding="async" />
                </ViewTransition>
                <span className="room-category-card__copy">
                  <span className="room-category-card__name">{room.name}</span>
                  <span className="room-category-card__teaser">{room.cardTagline}</span>
                </span>
                <span className="room-category-card__arrow" aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </ContentContainer>
      </section>
    </>
  )
}

function RoomCategoryDetail({ category }: { category: (typeof roomCategories)[number] }) {
  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const activeImage = category.gallery[activeImageIndex]

  return (
    <>
      <PageIntro eyebrow="Rooms & Suites" title={category.name} description={category.teaser} />
      <section className="room-detail section-space" aria-labelledby="room-detail-title">
        <ContentContainer>
          <Link className="room-detail__back" to="/rooms">← <span>All rooms & suites</span></Link>
          <div className="room-detail__layout">
            <div className="room-gallery">
              <figure className="room-gallery__main">
                <ViewTransition name={`room-image-${category.slug}`}>
                  <img src={activeImage.src} alt={activeImage.alt} loading="lazy" decoding="async" />
                </ViewTransition>
                <figcaption>{activeImage.label}</figcaption>
              </figure>
              <div className="room-gallery__thumbs" role="group" aria-label={`${category.name} image gallery`}>
                {category.gallery.map((image, index) => (
                  <button
                    className={`room-gallery__thumb${activeImageIndex === index ? ' is-active' : ''}`}
                    type="button"
                    key={`${category.slug}-${image.label}`}
                    onClick={() => setActiveImageIndex(index)}
                    aria-label={`Show ${category.name} image ${index + 1}`}
                    aria-pressed={activeImageIndex === index}
                  >
                    <img src={image.src} alt="" loading="lazy" decoding="async" />
                  </button>
                ))}
              </div>
            </div>
            <div className="room-detail__copy">
              <p className="eyebrow">Room category</p>
              <h2 id="room-detail-title">{category.name}</h2>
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
    </>
  )
}

function RoomsNotFound() {
  return (
    <section className="room-not-found section-space">
      <ContentContainer>
        <p className="eyebrow">Room category</p>
        <h1>We couldn’t find that room.</h1>
        <Link className="enquiry-link enquiry-link--quiet" to="/rooms">Back to rooms & suites <span aria-hidden="true">↗</span></Link>
      </ContentContainer>
    </section>
  )
}
