import juniorSuiteImage from '../assets/images/junior-suite.jpg'
import executiveSuiteImage from '../assets/images/standard-executive-suite.jpg'
import presidentialSuiteImage from '../assets/images/penthouse-presidential-suite.jpg'
import penthouseImage from '../assets/images/penthouse-suite.jpg'

export type RoomGalleryImage = {
  src: string
  alt: string
  label: string
}

export type RoomCategory = {
  slug: string
  name: string
  teaser: string
  description: string
  bedSize: string
  priceRange: string
  gallery: RoomGalleryImage[]
}

const galleryImage = (src: string, category: string, number: number): RoomGalleryImage => ({
  src,
  alt: `Illustrative placeholder image ${number} for the ${category}. Replace with an approved room photograph.`,
  label: `View ${number}`,
})

// The rates below are the supplied proposed figures, pending hotel management approval.
// Replace the sample wording and gallery images here when approved room details are available.
export const roomCategories: RoomCategory[] = [
  {
    slug: 'junior-suite',
    name: 'Junior Suite',
    teaser: 'A welcoming setting for a restful stay.',
    description: 'A comfortable room concept for guests seeking a calm place to settle in.',
    bedSize: 'King bed',
    priceRange: '₦30,000 – ₦50,000 per night',
    gallery: [
      galleryImage(juniorSuiteImage, 'Junior Suite', 1),
      galleryImage(executiveSuiteImage, 'Junior Suite', 2),
      galleryImage(penthouseImage, 'Junior Suite', 3),
    ],
  },
  {
    slug: 'executive-suite',
    name: 'Executive Suite',
    teaser: 'An inviting room concept with a composed, considered feel.',
    description: 'An illustrative room description, ready to be replaced with approved category details.',
    bedSize: 'King bed',
    priceRange: '₦85,000 – ₦110,000 per night',
    gallery: [
      galleryImage(executiveSuiteImage, 'Executive Suite', 1),
      galleryImage(juniorSuiteImage, 'Executive Suite', 2),
      galleryImage(presidentialSuiteImage, 'Executive Suite', 3),
    ],
  },
  {
    slug: 'presidential-suite',
    name: 'Presidential Suite',
    teaser: 'A refined room concept for an unhurried hotel stay.',
    description: 'A sample description for the Presidential Suite. Replace with confirmed room information.',
    bedSize: 'King bed',
    priceRange: '₦180,000 – ₦230,000 per night',
    gallery: [
      galleryImage(presidentialSuiteImage, 'Presidential Suite', 1),
      galleryImage(penthouseImage, 'Presidential Suite', 2),
      galleryImage(executiveSuiteImage, 'Presidential Suite', 3),
    ],
  },
  {
    slug: 'penthouse',
    name: 'Penthouse',
    teaser: 'A quiet room concept with a warm, contemporary mood.',
    description: 'A sample description for the Penthouse. Replace with confirmed room information.',
    bedSize: 'King bed',
    priceRange: '₦130,000 – ₦170,000 per night',
    gallery: [
      galleryImage(penthouseImage, 'Penthouse', 1),
      galleryImage(presidentialSuiteImage, 'Penthouse', 2),
      galleryImage(juniorSuiteImage, 'Penthouse', 3),
    ],
  },
]

// Change this number once to update all room booking links.
const roomBookingWhatsAppNumber = '2348163186622'

export function getRoomBookingUrl(categoryName: string) {
  const message = `Hello, I would like to enquire about the ${categoryName}. Please share availability and confirm the rate.`
  return `https://wa.me/${roomBookingWhatsAppNumber}?text=${encodeURIComponent(message)}`
}
