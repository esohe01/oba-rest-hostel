import juniorSuiteViewOne from '../assets/images/junior-suite-view-1.png'
import juniorSuiteViewTwo from '../assets/images/junior-suite-view-2.png'
import executiveSuiteViewOne from '../assets/images/executive-suite-view-1.png'
import executiveSuiteViewTwo from '../assets/images/executive-suite-view-2.png'
import penthouseViewOne from '../assets/images/penthouse-view-1.png'
import penthouseViewTwo from '../assets/images/penthouse-view-2.png'
import presidentialSuiteViewOne from '../assets/images/presidential-suite-view-1.png'
import presidentialSuiteViewTwo from '../assets/images/presidential-suite-view-2.png'
import presidentialSuiteViewThree from '../assets/images/presidential-suite-view-3.png'

export type RoomGalleryImage = {
  src: string
  alt: string
  label: string
}

export type RoomCategory = {
  slug: string
  name: string
  teaser: string
  cardTagline: string
  description: string
  bedSize: string
  priceRange: string
  gallery: RoomGalleryImage[]
}

const galleryImage = (src: string, category: string, number: number): RoomGalleryImage => ({
  src,
  alt: `${category} room interior, view ${number}.`,
  label: `View ${number}`,
})

export const roomCategories: RoomCategory[] = [
  {
    slug: 'junior-suite',
    name: 'Junior Suite',
    teaser: 'A welcoming setting for a restful stay.',
    cardTagline: 'A warm welcome for your time in Benin City.',
    description: 'Settle into a welcoming room for a comfortable stay in Benin City.',
    bedSize: 'King bed',
    priceRange: '₦30,000 – ₦50,000 per night',
    gallery: [
      galleryImage(juniorSuiteViewOne, 'Junior Suite', 1),
      galleryImage(juniorSuiteViewTwo, 'Junior Suite', 2),
    ],
  },
  {
    slug: 'executive-suite',
    name: 'Executive Suite',
    teaser: 'An inviting setting for a comfortable stay.',
    cardTagline: 'A considered setting for a calm stay.',
    description: 'Enjoy a comfortable setting in the Executive Suite at Oba’s Rest Hotel.',
    bedSize: 'King bed',
    priceRange: '₦85,000 – ₦110,000 per night',
    gallery: [
      galleryImage(executiveSuiteViewOne, 'Executive Suite', 1),
      galleryImage(executiveSuiteViewTwo, 'Executive Suite', 2),
    ],
  },
  {
    slug: 'presidential-suite',
    name: 'Presidential Suite',
    teaser: 'A refined setting for an unhurried stay.',
    cardTagline: 'A distinguished setting for your visit.',
    description: 'The Presidential Suite offers a refined setting for your time in Benin City.',
    bedSize: 'King bed',
    priceRange: '₦180,000 – ₦230,000 per night',
    gallery: [
      galleryImage(presidentialSuiteViewOne, 'Presidential Suite', 1),
      galleryImage(presidentialSuiteViewTwo, 'Presidential Suite', 2),
      galleryImage(presidentialSuiteViewThree, 'Presidential Suite', 3),
    ],
  },
  {
    slug: 'penthouse',
    name: 'Penthouse',
    teaser: 'A quiet setting with a warm, contemporary feel.',
    cardTagline: 'A contemporary note for your stay.',
    description: 'The Penthouse offers a calm place to settle in during your stay.',
    bedSize: 'King bed',
    priceRange: '₦130,000 – ₦170,000 per night',
    gallery: [
      galleryImage(penthouseViewOne, 'Penthouse', 1),
      galleryImage(penthouseViewTwo, 'Penthouse', 2),
    ],
  },
]

// Change this number once to update all room booking links.
const roomBookingWhatsAppNumber = '2348163186622'

export function getRoomBookingUrl(categoryName: string) {
  const message = `Hello, I would like to enquire about the ${categoryName}. Please share availability and confirm the rate.`
  return `https://wa.me/${roomBookingWhatsAppNumber}?text=${encodeURIComponent(message)}`
}
