import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { ContentContainer } from '../components/ContentContainer'
import { PageIntro } from '../components/PageIntro'
import { roomCategories, getRoomBookingUrl } from '../data/rooms'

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
      <PageIntro eyebrow="Stay" title="Rooms & Suites" description="Explore four room categories at Oba’s Rest Hotel and choose the one that suits your plans." />
      <section className="room-category-section section-space" aria-labelledby="room-category-title">
        <ContentContainer>
          <div className="room-category-section__intro">
            <p className="eyebrow">Room categories</p>
            <h2 id="room-category-title">Find your place to settle in.</h2>
            <p>Room images and details are replaceable design placeholders. Final room information and rates require hotel approval.</p>
          </div>
          <div className="room-category-grid">
            {roomCategories.map((room, index) => (
              <Link className="room-category-card" to={`/rooms/${room.slug}`} key={room.slug}>
                <img src={room.gallery[0].src} alt={room.gallery[0].alt} loading="lazy" decoding="async" />
                <span className="room-category-card__number">0{index + 1}</span>
                <span className="room-category-card__copy">
                  <span className="room-category-card__name">{room.name}</span>
                  <span className="room-category-card__teaser">{room.teaser}</span>
                </span>
                <span className="room-category-card__arrow" aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </ContentContainer>
      </section>
      <section className="page-disclaimer">
        <ContentContainer><p>All room images and descriptions on this page are placeholders for design review. Reception checks availability and confirms every booking.</p></ContentContainer>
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
                <img src={activeImage.src} alt={activeImage.alt} loading="lazy" decoding="async" />
                <figcaption>{activeImage.label} · Illustrative placeholder</figcaption>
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
              <p className="room-gallery__note">Gallery images are illustrative placeholders. Replace with approved photographs for this room category.</p>
            </div>
            <div className="room-detail__copy">
              <p className="eyebrow">Room category</p>
              <h2 id="room-detail-title">{category.name}</h2>
              <p className="room-detail__description">{category.description}</p>
              <dl className="room-detail__facts">
                <div><dt>Bed size</dt><dd>{category.bedSize}</dd></div>
                <div><dt>Proposed price range</dt><dd>{category.priceRange}</dd></div>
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
