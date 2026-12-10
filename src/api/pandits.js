/**
 * Hardcoded Panditji roster for this domain — no remote pandit API.
 */

const LOGO = 'https://gems.b-cdn.net/gems-and-jewels-logo.png'

/** Fixed list: name + image only (as supplied). */
export const HARDCODED_PANDITS = [
  {
    id: 'pooja-sharma',
    name: 'Pooja Sharma',
    image: 'https://forimage.b-cdn.net/IMG_1041.png',
  },
  {
    id: 'subhash-rana',
    name: 'Subhash Rana',
    image: 'https://forimage.b-cdn.net/1234.PNG',
  },
  {
    id: 'vinay-bharadwaj',
    name: 'Vinay Bharadwaj',
    image: 'https://pndit.b-cdn.net/WhatsApp%20Image%202026-09-05%20at%2014.21.45.jpeg',
  },
  {
    id: 'shilpi-ranjan',
    name: 'Shilpi Ranjan',
    image: 'https://forimage.b-cdn.net/IMG_0621.PNG',
  },
  {
    id: 'nidhi-purani',
    name: 'Nidhi Purani',
    image: 'https://forimage.b-cdn.net/a2.PNG',
  },
  {
    id: 'kavita-vajpai',
    name: 'Kavita Vajpai',
    image: 'https://forimage.b-cdn.net/IMG_0849.PNG',
  },
  {
    id: 'arvind-aseem',
    name: 'Arvind Aseem',
    image: 'https://forimage.b-cdn.net/IMG_1835.PNG',
  },
]

function mapHardcoded(item) {
  return {
    id: item.id,
    name: item.name || 'Panditji',
    title: 'Panditji',
    specialty: '',
    image: item.image || LOGO,
    languages: [],
    sessionModes: ['Call'],
    sessionFee: '',
    experienceYears: '',
    phone: '',
    gender: '',
    status: 'AVAILABLE',
    available: true,
    isActive: true,
  }
}

export async function loadPandits() {
  return HARDCODED_PANDITS.map(mapHardcoded)
}
