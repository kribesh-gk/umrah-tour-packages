import heroMakkahImg from '../assets/images/hero_umrah_pilgrims_1797520308139.jpg';
import madinahCourtyardImg from '../assets/images/madinah_courtyard_pilgrims_1797520305948.jpg';
import haramainTrainImg from '../assets/images/haramain_train_travelers_1797520305870.jpg';
import standardHotelImg from '../assets/images/standard_hotel_madinah_1797520687518.jpg';
import deluxeHotelImg from '../assets/images/deluxe_hotel_makkah_1797520686831.jpg';
import ziyaratGroupImg from '../assets/images/umrah_ziyarat_group_1797520686028.jpg';
import makkahTwilightImg from '../assets/images/makkah_dua_twilight_1797520687949.jpg';
import boardingFamilyImg from '../assets/images/saudia_boarding_family_1797687694214.jpg';
import madinahSunsetImg from '../assets/images/madinah_green_dome_sunset_1797687694107.jpg';
import rawdahArchesImg from '../assets/images/rawdah_islamic_arches_1797687694287.jpg';
import datesZamzamImg from '../assets/images/dates_zamzam_hospitality_1797687693416.jpg';
import familyPortraitImg from '../assets/images/pilgrim_portrait_family_1797687695780.jpg';

export type PackageTierId = 'standard' | 'deluxe';
export type RoomOccupancyId = 'quad' | 'triple' | 'double' | 'single';
export type PaymentMethodId = 'full' | 'tabby' | 'tamara';

export interface RoomRate {
  id: RoomOccupancyId;
  label: string;
  guestsPerRoom: number;
  priceAed: number;
}

export interface UmrahPackage {
  id: PackageTierId;
  name: string;
  subtitle: string;
  startingPriceAed: number;
  hotels: {
    madinah: string;
    makkah: string;
  };
  rates: RoomRate[];
  childWithoutBedAed: number;
  infantAed: number;
  highlights: string[];
}

export interface FlightLeg {
  leg: string;
  date: string;
  routeCode: string;
  routeLabel: string;
  time: string;
  flightNumber: string;
  airline: string;
}

export interface InclusionItem {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ItineraryDay {
  day: string;
  date: string;
  city: string;
  title: string;
  description: string;
  accent: 'emerald' | 'gold' | 'teal' | 'coral';
  imageKey: keyof typeof PILGRIM_IMAGES;
  alt: string;
}

export interface PilgrimStory {
  name: string;
  location: string;
  packageTaken: string;
  quote: string;
  outcome: string;
}

export const PILGRIM_IMAGES = {
  heroMakkah: heroMakkahImg,
  madinahCourtyard: madinahCourtyardImg,
  haramainTrain: haramainTrainImg,
  standardHotel: standardHotelImg,
  deluxeHotel: deluxeHotelImg,
  ziyaratGroup: ziyaratGroupImg,
  makkahTwilight: makkahTwilightImg,
  boardingFamily: boardingFamilyImg,
  madinahSunset: madinahSunsetImg,
  rawdahArches: rawdahArchesImg,
  datesZamzam: datesZamzamImg,
  familyPortrait: familyPortraitImg,
};

export const DAY_BY_DAY_ITINERARY: ItineraryDay[] = [
  {
    day: 'Day 01',
    date: '05 Jan 2027',
    city: 'Dubai → Madinah',
    title: 'Direct Saudia Departure & Arrival in Madinah',
    description:
      'Board Saudia SV567 from Dubai (11:10) and land smoothly in Madinah (13:20). Check in to your Madinah hotel and spend your first evening in peaceful prayer at Masjid an-Nabawi.',
    accent: 'emerald',
    imageKey: 'boardingFamily',
    alt: 'Smiling Muslim family walking through the sunlit Dubai airport terminal toward their departure gate.',
  },
  {
    day: 'Day 02',
    date: '06 Jan 2027',
    city: 'Madinah',
    title: 'Al-Rawdah Assistance & Guided Ziyarat',
    description:
      'Enjoy morning prayers under the iconic shading umbrellas, coordinated Rawdah scheduling support, and a guided tour of revered historical sites across Madinah.',
    accent: 'gold',
    imageKey: 'rawdahArches',
    alt: 'Sunlit emerald and gold geometric archways inside a grand mosque courtyard in Madinah.',
  },
  {
    day: 'Day 03',
    date: '07 Jan 2027',
    city: 'Madinah → Makkah',
    title: 'Haramain High-Speed Train & First Umrah',
    description:
      'Travel swiftly and comfortably aboard the included Haramain High-Speed Train to Makkah, check in to your Makkah hotel, and perform your Umrah with dedicated guidance.',
    accent: 'teal',
    imageKey: 'haramainTrain',
    alt: 'Happy Muslim couple smiling inside the modern Haramain High-Speed Train traveling between Madinah and Makkah.',
  },
  {
    day: 'Day 04',
    date: '08 Jan 2027',
    city: 'Makkah',
    title: 'Holy Places Ziyarat & Pre-Prayer Reflection',
    description:
      'Join our group guide for Makkah historical Ziyarat excursions in the morning, followed by unrushed afternoon Tawaf and heartfelt dua around the Kaaba.',
    accent: 'coral',
    imageKey: 'ziyaratGroup',
    alt: 'Diverse group of smiling Muslim pilgrims exploring sunlit arches and palm trees during a Ziyarat tour.',
  },
  {
    day: 'Day 05',
    date: '09 Jan 2027',
    city: 'Makkah',
    title: 'Unrushed Worship, Lectures & Twilight Dua',
    description:
      'Attend a reflective Umrah lecture and Q&A, savor quiet moments overlooking Masjid al-Haram at sunset, and receive your sealed 5-liter Zamzam water allocation.',
    accent: 'emerald',
    imageKey: 'makkahTwilight',
    alt: 'Muslim pilgrims offering dua along the upper marble gallery of Masjid al-Haram overlooking the Kaaba at sunset.',
  },
  {
    day: 'Day 06',
    date: '10 Jan 2027',
    city: 'Jeddah → Dubai',
    title: 'Farewell Tawaf & Return to Dubai',
    description:
      'Complete your farewell prayers before transferring to Jeddah Airport for Saudia SV550 (15:45), arriving warmly back at Dubai International at 19:30.',
    accent: 'gold',
    imageKey: 'datesZamzam',
    alt: 'Premium Madinah dates in a brass bowl beside a crystal carafe of Zamzam water and Arabic coffee dallah.',
  },
];

export const PILGRIM_STORIES: PilgrimStory[] = [
  {
    name: 'Tariq & Nadia Al-Hammadi',
    location: 'Sharjah, UAE',
    packageTaken: 'Deluxe Package · Double Sharing',
    quote:
      'Having the Haramain High-Speed Train already arranged made traveling with my elderly parents completely effortless. From landing in Madinah to DoubleTree Jabal Omar in Makkah, every step felt calm and organized.',
    outcome: 'Booked with Tabby in 4 monthly payments',
  },
  {
    name: 'Dr. Samira Qureshi & Family',
    location: 'Dubai, UAE',
    packageTaken: 'Standard Package · Quad Sharing',
    quote:
      'It was our children’s very first Umrah. The guided Umrah lecture prepared them beautifully, and the Rawdah assistance saved us hours of confusion.',
    outcome: '5-person family group departed DXB on Saudia',
  },
  {
    name: 'Yusuf & Zainab Rahman',
    location: 'Abu Dhabi, UAE',
    packageTaken: 'Deluxe Package · Quad Sharing',
    quote:
      'Everything matched the schedule to the minute—Saudia flights, clean hotels, warm Ziyarat guides, and sealed Zamzam waiting at departure. We felt cared for like family.',
    outcome: 'Returning with parents for New Year 2027',
  },
];

export const CAMPAIGN_META = {
  campaignTitle: 'New Year 2027 Umrah Air Packages',
  departureDate: '05 Jan 2027',
  returnDate: '10 Jan 2027',
  durationLabel: '5 Nights / 6 Days',
  staySplit: '2 Nights in Madinah + 3 Nights in Makkah',
  airline: 'Saudia Airlines',
  departureCity: 'Dubai (DXB)',
};

export const FLIGHT_SCHEDULE: FlightLeg[] = [
  {
    leg: 'Outbound Flight',
    date: '05 Jan 2027',
    routeCode: 'DXB – MED',
    routeLabel: 'Dubai International to Madinah',
    time: '11:10 – 13:20',
    flightNumber: 'SV567',
    airline: 'Saudia',
  },
  {
    leg: 'Return Flight',
    date: '10 Jan 2027',
    routeCode: 'JED – DXB',
    routeLabel: 'Jeddah to Dubai International',
    time: '15:45 – 19:30',
    flightNumber: 'SV550',
    airline: 'Saudia',
  },
];

export const UMRAH_PACKAGES: Record<PackageTierId, UmrahPackage> = {
  standard: {
    id: 'standard',
    name: 'Standard Package',
    subtitle: 'Essential comfort in Madinah & Makkah with Haramain High-Speed Train',
    startingPriceAed: 3700,
    hotels: {
      madinah: 'Diyar Taqwa / Diyar Al Salam',
      makkah: 'Infinity Hotel',
    },
    rates: [
      { id: 'quad', label: 'Quad Sharing', guestsPerRoom: 4, priceAed: 3700 },
      { id: 'triple', label: 'Triple Sharing', guestsPerRoom: 3, priceAed: 3900 },
      { id: 'double', label: 'Double Sharing', guestsPerRoom: 2, priceAed: 4200 },
      { id: 'single', label: 'Single Room', guestsPerRoom: 1, priceAed: 5500 },
    ],
    childWithoutBedAed: 3300,
    infantAed: 1200,
    highlights: ['Haramain Train Included', 'Breakfast Not Included'],
  },
  deluxe: {
    id: 'deluxe',
    name: 'Deluxe Package',
    subtitle: 'Elevated stays featuring DoubleTree Jabal Omar in Makkah & Worth Tharwat in Madinah',
    startingPriceAed: 4300,
    hotels: {
      madinah: 'Worth Tharwat',
      makkah: 'DoubleTree Jabal Omar',
    },
    rates: [
      { id: 'quad', label: 'Quad Sharing', guestsPerRoom: 4, priceAed: 4300 },
      { id: 'triple', label: 'Triple Sharing', guestsPerRoom: 3, priceAed: 4600 },
      { id: 'double', label: 'Double Sharing', guestsPerRoom: 2, priceAed: 5000 },
      { id: 'single', label: 'Single Room', guestsPerRoom: 1, priceAed: 7000 },
    ],
    childWithoutBedAed: 3300,
    infantAed: 1200,
    highlights: ['Haramain Train Included', 'Breakfast Not Included'],
  },
};

export const PACKAGE_INCLUSIONS: InclusionItem[] = [
  {
    number: '01',
    title: 'Return Air Ticket (Dubai – Madinah / Jeddah – Dubai)',
    description:
      'Direct Saudia Airlines flights departing Dubai on 05 Jan (SV567) and returning from Jeddah on 10 Jan (SV550).',
  },
  {
    number: '02',
    title: '2 Nights in Madinah + 3 Nights in Makkah',
    description:
      'Curated hotel accommodation in both holy cities across Standard or Deluxe hotel tiers.',
  },
  {
    number: '03',
    title: 'Haramain High-Speed Train',
    description:
      'Comfortable high-speed rail journey connecting Madinah and Makkah included in both packages.',
  },
  {
    number: '04',
    title: 'Umrah Visa',
    description:
      'Complete Umrah visa processing and entry documentation handled on your behalf prior to departure.',
  },
  {
    number: '05',
    title: 'Rawdah Assistance',
    description:
      'Guided coordination and scheduling support for visiting Al-Rawdah Al-Sharifah in Masjid an-Nabawi.',
  },
  {
    number: '06',
    title: 'Holy Places Visit – Makkah & Madinah',
    description:
      'Organized Ziyarat excursions to historic Islamic landmarks in both Madinah and Makkah.',
  },
  {
    number: '07',
    title: 'Umrah Lecture & Guidance',
    description:
      'Pre-departure and on-ground religious guidance so first-time and returning pilgrims perform every rite with confidence.',
  },
  {
    number: '08',
    title: 'Zamzam Water',
    description:
      '5-liter sealed Zamzam water allocation arranged for your return journey.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Are meals or breakfast included in the packages?',
    answer:
      'Breakfast is not included in either the Standard or Deluxe packages. Both hotels are located near dining options and food courts in Madinah and Makkah.',
  },
  {
    question: 'How does the Tabby and Tamara installment payment work?',
    answer:
      'Eligible UAE residents can split their Umrah package total into interest-free monthly installments via Tabby or Tamara upon booking confirmation with our travel desk.',
  },
  {
    question: 'Which flights and dates are locked for this package?',
    answer:
      'The group departs Dubai (DXB) on 05 Jan 2027 at 11:10 arriving Madinah (MED) at 13:20 on Saudia SV567, and returns from Jeddah (JED) on 10 Jan 2027 at 15:45 arriving Dubai (DXB) at 19:30 on Saudia SV550.',
  },
  {
    question: 'What are the rates for children and infants?',
    answer:
      'For both Standard and Deluxe packages, a Child Without Bed is AED 3,300 and an Infant is AED 1,200. Children requiring their own bed follow the selected room sharing adult rate.',
  },
];
