import { Address, DineoutRestaurant, Restaurant } from '@/types'

interface CityProfile {
  cityName: string
  areas: string[]
  restaurantNameOverrides: Record<string, string>
  dineoutNameOverrides: Record<string, string>
}

const CITY_PROFILES: Record<string, CityProfile> = {
  bangalore: {
    cityName: 'Bengaluru',
    areas: [
      'Koramangala 4th Block',
      'HSR Sector 2',
      'Indiranagar 100ft Rd',
      'BTM Layout 2nd Stage',
      'Jayanagar 4th Block',
      'Near Tech Park Gate',
      'Madiwala Market',
      'SG Palya Campus',
    ],
    restaurantNameOverrides: {},
    dineoutNameOverrides: {},
  },
  mumbai: {
    cityName: 'Mumbai',
    areas: [
      'Bandra West',
      'Andheri West',
      'Powai Campus',
      'Dadar East',
      'Lower Parel',
      'Juhu Tara Rd',
      'Matunga East',
      'Vashi Sector 17',
    ],
    restaurantNameOverrides: {
      r1: 'Bombay SpiceRoute Kitchen',
      r2: 'Matunga Dosa Junction',
      r4: 'Pali Hill Dhaba Tales',
      r6: 'Colaba Royal Biryani',
      r8: 'Powai Campus Canteen Co.',
      r11: 'Carter Rd Chai & Vada Pav',
      r13: 'Dadar Ghar Ka Dabba',
      r18: 'Matunga Shree Sagar',
      r22: 'VJTI Hostel Mess Express',
    },
    dineoutNameOverrides: {
      d1: 'Bandra Kettle Bistro',
      d2: 'Marine Terrace & Tandoor',
      d3: 'Powai Courtyard Cafe',
      d4: 'Parel Bamboo & Broth',
      d5: 'Colaba Saffron & Salt',
    },
  },
  delhi: {
    cityName: 'Delhi NCR',
    areas: [
      'Connaught Place',
      'Hauz Khas Village',
      'North Campus DU',
      'Satya Niketan',
      'Saket District',
      'Lajpat Nagar',
      'Noida Sector 18',
      'CyberHub Gurugram',
    ],
    restaurantNameOverrides: {
      r1: 'Delhi SpiceRoute Kitchen',
      r2: 'CP South Indian Express',
      r4: 'Karol Bagh Dhaba Tales',
      r6: 'Purani Dilli Royal Biryani',
      r8: 'North Campus Canteen Co.',
      r11: 'Hudson Lane Chai & Samosa',
      r13: 'Satya Niketan Ghar Ka Dabba',
      r18: 'Saravana Sagar Express',
      r22: 'DU Hostel Mess Express',
    },
    dineoutNameOverrides: {
      d1: 'CP Copper Kettle Bistro',
      d2: 'Hauz Khas Terrace & Tandoor',
      d3: 'Khan Market Courtyard Cafe',
      d4: 'Saket Bamboo & Broth',
      d5: 'CyberHub Saffron & Salt',
    },
  },
  pune: {
    cityName: 'Pune',
    areas: [
      'FC Road',
      'Viman Nagar',
      'Koregaon Park',
      'Kothrud',
      'Baner High Street',
      'Hinjewadi Phase 1',
      'Aundh',
      'Deccan Gymkhana',
    ],
    restaurantNameOverrides: {
      r1: 'Deccan SpiceRoute Kitchen',
      r2: 'Vaishali Dosa Express',
      r4: 'FC Road Punjabi Dhaba',
      r8: 'Viman Nagar Campus Canteen',
      r11: 'KP Chai & Misal Adda',
      r13: 'Kothrud Ghar Ka Dabba',
      r22: 'COEP Hostel Mess Express',
    },
    dineoutNameOverrides: {
      d1: 'Koregaon Copper Kettle',
      d2: 'Baner Terrace & Tandoor',
      d3: 'FC Road Courtyard Cafe',
      d4: 'Viman Bamboo & Broth',
      d5: 'Aundh Saffron & Salt',
    },
  },
  hyderabad: {
    cityName: 'Hyderabad',
    areas: [
      'Gachibowli',
      'Madhapur',
      'Hitech City',
      'Banjara Hills',
      'Jubilee Hills',
      'Kukatpally',
      'Ameerpet',
      'Secunderabad',
    ],
    restaurantNameOverrides: {
      r1: 'Deccan SpiceRoute Kitchen',
      r2: 'Jubilee Tiffin Express',
      r6: 'Charminar Nizam Biryani',
      r8: 'IIIT Campus Canteen Co.',
      r11: 'Madhapur Irani Chai & Osmania',
      r13: 'Ameerpet Ghar Ka Dabba',
      r22: 'Gachibowli Hostel Mess',
    },
    dineoutNameOverrides: {
      d1: 'Jubilee Kettle Bistro',
      d2: 'Banjara Terrace & Tandoor',
      d3: 'Hitech Courtyard Cafe',
      d4: 'Madhapur Bamboo & Broth',
      d5: 'Gachibowli Saffron & Salt',
    },
  },
  chennai: {
    cityName: 'Chennai',
    areas: [
      'Adyar',
      'Anna Nagar',
      'T. Nagar',
      'Velachery',
      'OMR Thoraipakkam',
      'Mylapore',
      'Nungambakkam',
      'Guindy Campus',
    ],
    restaurantNameOverrides: {
      r2: 'Mylapore Dosa Junction',
      r8: 'Guindy Campus Canteen Co.',
      r11: 'Marina Chai & Sundal Adda',
      r18: 'Adyar Shree Sagar',
      r22: 'OMR Hostel Mess Express',
    },
    dineoutNameOverrides: {
      d1: 'Nungambakkam Kettle Bistro',
      d2: 'Besant Terrace & Tandoor',
      d3: 'Adyar Courtyard Cafe',
      d4: 'Anna Nagar Bamboo & Broth',
      d5: 'ECR Saffron & Salt',
    },
  },
  kolkata: {
    cityName: 'Kolkata',
    areas: [
      'Park Street',
      'Salt Lake Sector V',
      'Jadavpur',
      'Ballygunge',
      'New Town',
      'Gariahat',
      'Esplanade',
      'Howrah Maidan',
    ],
    restaurantNameOverrides: {
      r1: 'Park Street SpiceRoute',
      r3: 'New Market RollCraft Co.',
      r6: 'Awadh Royal Kolkata Biryani',
      r8: 'Jadavpur Campus Canteen',
      r11: 'College St Chai & Singara',
      r22: 'Salt Lake Hostel Mess',
    },
    dineoutNameOverrides: {
      d1: 'Park Street Kettle Bistro',
      d2: 'Salt Lake Terrace & Tandoor',
      d3: 'Ballygunge Courtyard Cafe',
      d4: 'New Town Bamboo & Broth',
      d5: 'Gariahat Saffron & Salt',
    },
  },
}

const CITY_MATCHERS: { key: keyof typeof CITY_PROFILES; keywords: string[]; pinPrefixes: string[] }[] = [
  {
    key: 'mumbai',
    keywords: ['mumbai', 'bombay', 'bandra', 'andheri', 'powai', 'dadar', 'juhu', 'thane', 'navi mumbai', 'vashi', 'parel', 'borivali', 'malad', 'colaba', 'chembur', 'matunga'],
    pinPrefixes: ['400', '401'],
  },
  {
    key: 'delhi',
    keywords: ['delhi', 'new delhi', 'noida', 'gurgaon', 'gurugram', 'faridabad', 'ghaziabad', 'connaught', 'hauz khas', 'saket', 'dwarka', 'lajpat', 'rohini', 'karol bagh', 'satya niketan'],
    pinPrefixes: ['110', '122', '201'],
  },
  {
    key: 'pune',
    keywords: ['pune', 'kothrud', 'baner', 'viman nagar', 'koregaon', 'hinjewadi', 'wakad', 'aundh', 'fc road', 'shivajinagar', 'pimpri', 'chinchwad'],
    pinPrefixes: ['411'],
  },
  {
    key: 'hyderabad',
    keywords: ['hyderabad', 'secunderabad', 'gachibowli', 'madhapur', 'hitech', 'banjara', 'jubilee', 'kukatpally', 'ameerpet', 'kondapur', 'begumpet'],
    pinPrefixes: ['500'],
  },
  {
    key: 'chennai',
    keywords: ['chennai', 'madras', 'adyar', 'anna nagar', 't nagar', 'velachery', 'omr', 'guindy', 'mylapore', 'nungambakkam', 'tambaram'],
    pinPrefixes: ['600'],
  },
  {
    key: 'kolkata',
    keywords: ['kolkata', 'calcutta', 'salt lake', 'park street', 'jadavpur', 'ballygunge', 'new town', 'gariahat', 'howrah'],
    pinPrefixes: ['700', '711'],
  },
  {
    key: 'bangalore',
    keywords: ['bengaluru', 'bangalore', 'koramangala', 'hsr', 'indiranagar', 'btm', 'jayanagar', 'whitefield', 'marathahalli', 'electronic city', 'madiwala', 'ejipura', 'sg palya', 'domlur'],
    pinPrefixes: ['560'],
  },
]

function extractCustomCityName(address?: Address): string {
  if (!address) return 'Bengaluru'
  const raw = (address.area || '').trim()
  if (!raw || raw.toLowerCase().includes('detected area')) return 'Your City'

  // If format is "Suburb, City" pick the last non-empty segment
  const parts = raw
    .split(',')
    .map((p) => p.trim())
    .filter((p) => p && !/^\d{5,6}$/.test(p))
  if (parts.length >= 2) return parts[parts.length - 1]
  if (parts.length === 1) return parts[0]
  return 'Your City'
}

export function resolveCityProfile(address?: Address): CityProfile {
  if (!address) return CITY_PROFILES.bangalore

  const text = `${address.area || ''} ${address.line1 || ''} ${address.landmark || ''}`.toLowerCase()
  const pin = (address.pincode || '').trim()

  for (const matcher of CITY_MATCHERS) {
    const keywordHit = matcher.keywords.some((kw) => text.includes(kw))
    const pinHit = matcher.pinPrefixes.some((p) => pin.startsWith(p))
    if (keywordHit || pinHit) {
      return CITY_PROFILES[matcher.key]
    }
  }

  // Dynamic fallback profile for ANY city/town entered by the user!
  const cityName = extractCustomCityName(address)
  const localArea = address.area?.split(',')[0]?.trim() || cityName
  return {
    cityName,
    areas: [
      `${localArea} Central`,
      `${cityName} Main Market`,
      `${cityName} University Rd`,
      `Near ${localArea} Chowk`,
      `${cityName} Station Road`,
      `${cityName} City Square`,
      `${localArea} Phase 2`,
      `${cityName} Campus Gate`,
    ],
    restaurantNameOverrides: {
      r1: `${cityName} SpiceRoute Kitchen`,
      r4: `${cityName} Punjabi Dhaba`,
      r8: `${localArea} Campus Canteen`,
      r11: `${cityName} Chai & Samosa Adda`,
      r13: `${localArea} Ghar Ka Dabba`,
      r22: `${cityName} Hostel Mess Express`,
    },
    dineoutNameOverrides: {
      d1: `${cityName} Copper Kettle Bistro`,
      d2: `${cityName} Terrace & Tandoor`,
      d3: `${localArea} Courtyard Cafe`,
      d4: `${cityName} Bamboo & Broth`,
      d5: `${cityName} Saffron & Salt`,
    },
  }
}

export function localizeRestaurants(restaurants: Restaurant[], address?: Address): Restaurant[] {
  const profile = resolveCityProfile(address)
  return restaurants.map((r, idx) => ({
    ...r,
    name: profile.restaurantNameOverrides[r.id] ?? r.name,
    area: profile.areas[idx % profile.areas.length],
  }))
}

export function localizeDineout(
  places: DineoutRestaurant[],
  address?: Address
): DineoutRestaurant[] {
  const profile = resolveCityProfile(address)
  return places.map((d, idx) => ({
    ...d,
    name: profile.dineoutNameOverrides[d.id] ?? d.name,
    area: profile.areas[idx % profile.areas.length],
  }))
}

