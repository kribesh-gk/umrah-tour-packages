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
import makkahSunriseImg from '../assets/images/makkah_clock_tower_sunrise_1797758213057.jpg';
import familyMadinahSmilesImg from '../assets/images/umrah_family_madinah_smiles_1797758212932.jpg';
import madinahLanternsImg from '../assets/images/madinah_lanterns_evening_1797758215344.jpg';
import guidanceLectureImg from '../assets/images/umrah_guidance_lecture_1797758216291.jpg';

export type PackageTierId = 'standard' | 'deluxe';
export type RoomOccupancyId = 'quad' | 'triple' | 'double' | 'single';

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

export interface JourneyPillar {
  label: string;
  routeCode: string;
  title: string;
  description: string;
  footerLeft: string;
  footerRight: string;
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

export interface SeoGuideTopic {
  number: string;
  title: string;
  body: string;
  keywords: string;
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
  makkahSunrise: makkahSunriseImg,
  familyMadinahSmiles: familyMadinahSmilesImg,
  madinahLanterns: madinahLanternsImg,
  guidanceLecture: guidanceLectureImg,
};

export const CAMPAIGN_META = {
  campaignTitle: 'All-Inclusive Umrah Packages from Dubai & UAE',
  durationLabel: '5 Nights / 6 Days',
  staySplit: '2 Nights in Madinah + 3 Nights in Makkah',
  airline: 'Return Airfare Included',
  departureCity: 'Dubai (DXB)',
};

export const JOURNEY_PILLARS: JourneyPillar[] = [
  {
    label: 'Round-Trip Airfare',
    routeCode: 'DXB – MED',
    title: 'Convenient Departures from Dubai',
    description:
      'Fly directly from Dubai to Madinah so your family begins the sacred journey near Masjid an-Nabawi with minimal travel fatigue.',
    footerLeft: 'Flexible Group Dates',
    footerRight: 'Direct Air Ticket',
  },
  {
    label: 'Inter-City Rail Transfer',
    routeCode: 'MED – MAK',
    title: 'Haramain High-Speed Train Included',
    description:
      'Skip long road transfers and glide smoothly in air-conditioned comfort between Madinah and Makkah aboard the Haramain High-Speed Train.',
    footerLeft: '2 Nights Madinah',
    footerRight: '3 Nights Makkah',
  },
  {
    label: 'Smooth Return Journey',
    routeCode: 'JED – DXB',
    title: 'Easy Return via Jeddah to Dubai',
    description:
      'Enjoy unrushed farewell prayers in Makkah before returning comfortably from Jeddah to Dubai International with your sealed Zamzam water.',
    footerLeft: 'Guided Assistance',
    footerRight: 'Zamzam Included',
  },
];

export const DAY_BY_DAY_ITINERARY: ItineraryDay[] = [
  {
    day: 'Day 01',
    city: 'Dubai → Madinah',
    title: 'Departure from Dubai & Welcome to Madinah',
    description:
      'Depart from Dubai International Airport and arrive comfortably in Madinah. Check in to your selected hotel and spend your first serene evening in prayer at Masjid an-Nabawi.',
    accent: 'emerald',
    imageKey: 'boardingFamily',
    alt: 'Smiling Muslim family walking together through the sunlit Dubai airport terminal before their Umrah journey.',
  },
  {
    day: 'Day 02',
    city: 'Madinah',
    title: 'Al-Rawdah Assistance & Madinah Ziyarat Tour',
    description:
      'Begin with peaceful morning prayers beneath the iconic umbrellas, coordinated Rawdah visit support, and a guided excursion to historic Islamic landmarks in Madinah.',
    accent: 'gold',
    imageKey: 'rawdahArches',
    alt: 'Sunlit emerald and gold geometric archways inside a grand mosque courtyard in Madinah.',
  },
  {
    day: 'Day 03',
    city: 'Madinah → Makkah',
    title: 'Haramain High-Speed Train & First Umrah',
    description:
      'Board the included Haramain High-Speed Train from Madinah to Makkah. Settle into your Makkah hotel and perform Umrah with dedicated scholar guidance.',
    accent: 'teal',
    imageKey: 'haramainTrain',
    alt: 'Happy Muslim couple smiling inside the modern Haramain High-Speed Train traveling between Madinah and Makkah.',
  },
  {
    day: 'Day 04',
    city: 'Makkah',
    title: 'Makkah Holy Places Ziyarat & Tawaf',
    description:
      'Explore revered historical sites across Makkah during a guided Ziyarat tour, followed by quiet afternoon Tawaf and heartfelt dua at Masjid al-Haram.',
    accent: 'coral',
    imageKey: 'ziyaratGroup',
    alt: 'Diverse group of smiling Muslim pilgrims exploring sunlit arches and palm trees during a guided Umrah Ziyarat tour.',
  },
  {
    day: 'Day 05',
    city: 'Makkah',
    title: 'Umrah Guidance, Reflection & Twilight Dua',
    description:
      'Deepen your spiritual journey with a reflective group lecture and Q&A, enjoy sunset views over the Kaaba, and receive your sealed 5-liter Zamzam water.',
    accent: 'emerald',
    imageKey: 'makkahTwilight',
    alt: 'Muslim pilgrims offering dua along the upper marble gallery of Masjid al-Haram overlooking the Kaaba at sunset.',
  },
  {
    day: 'Day 06',
    city: 'Jeddah → Dubai',
    title: 'Farewell Tawaf & Return to Dubai',
    description:
      'Perform farewell prayers at Masjid al-Haram before transferring smoothly to Jeddah for your return journey home to Dubai with lasting spiritual memories.',
    accent: 'gold',
    imageKey: 'datesZamzam',
    alt: 'Premium Madinah dates in a hammered brass bowl beside a crystal carafe of Zamzam water and Arabic coffee dallah.',
  },
];

export const PILGRIM_STORIES: PilgrimStory[] = [
  {
    name: 'Tariq & Nadia Al-Hammadi',
    location: 'Sharjah, UAE',
    packageTaken: 'Deluxe Umrah Package · Double Sharing',
    quote:
      'Having the Haramain High-Speed Train included made traveling with our elderly parents completely effortless. From Madinah to DoubleTree Jabal Omar in Makkah, every detail felt calm and well organized.',
    outcome: 'Seamless family journey from the UAE',
  },
  {
    name: 'Dr. Samira Qureshi & Family',
    location: 'Dubai, UAE',
    packageTaken: 'Standard Umrah Package · Quad Sharing',
    quote:
      'It was our children’s very first Umrah from Dubai. The pre-departure Umrah lecture prepared them beautifully, and the Rawdah assistance saved our family hours of stress.',
    outcome: '5-person family group traveling together',
  },
  {
    name: 'Yusuf & Zainab Rahman',
    location: 'Abu Dhabi, UAE',
    packageTaken: 'Deluxe Umrah Package · Quad Sharing',
    quote:
      'Clean hotels near both Haramain, knowledgeable Ziyarat guides, and sealed Zamzam arranged smoothly for the trip home. We genuinely felt cared for like family from start to finish.',
    outcome: 'Highly recommended for first-time pilgrims',
  },
];

export const UMRAH_PACKAGES: Record<PackageTierId, UmrahPackage> = {
  standard: {
    id: 'standard',
    name: 'Standard Package',
    subtitle:
      'Affordable Umrah package from Dubai with Madinah & Makkah hotels and Haramain High-Speed Train',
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
    subtitle:
      'Premium family Umrah package featuring DoubleTree Jabal Omar in Makkah & Worth Tharwat in Madinah',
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
      'Convenient round-trip airfare from Dubai into Madinah and returning smoothly from Jeddah to Dubai.',
  },
  {
    number: '02',
    title: '2 Nights in Madinah + 3 Nights in Makkah',
    description:
      'Curated hotel accommodation near both Holy Mosques across our Standard and Deluxe Umrah tiers.',
  },
  {
    number: '03',
    title: 'Haramain High-Speed Train',
    description:
      'Fast, comfortable high-speed rail travel connecting Madinah and Makkah included in both packages.',
  },
  {
    number: '04',
    title: 'Umrah Visa Processing',
    description:
      'Complete Umrah visa documentation and entry coordination handled smoothly for UAE residents and families.',
  },
  {
    number: '05',
    title: 'Rawdah Assistance',
    description:
      'Dedicated coordination and scheduling support to help pilgrims visit Al-Rawdah Al-Sharifah in Masjid an-Nabawi.',
  },
  {
    number: '06',
    title: 'Holy Places Visit – Makkah & Madinah',
    description:
      'Guided Ziyarat excursions covering cherished Islamic heritage sites across both Madinah and Makkah.',
  },
  {
    number: '07',
    title: 'Umrah Lecture & Guidance',
    description:
      'Pre-departure and on-ground spiritual guidance so first-time and returning pilgrims perform every rite with peace of mind.',
  },
  {
    number: '08',
    title: 'Zamzam Water',
    description:
      'Sealed 5-liter Zamzam water allocation arranged cleanly for every eligible traveler returning to Dubai.',
  },
];

export const SEO_GUIDE_TOPICS: SeoGuideTopic[] = [
  {
    number: '01',
    title: 'Why Book an All-Inclusive Umrah Package from Dubai?',
    body: 'Planning Umrah independently across flights, Umrah visa applications, Madinah and Makkah hotels, and inter-city rail tickets can quickly become stressful. Our all-inclusive Umrah packages from Dubai bring return airfare, 5-night stays near the Haramain, the Haramain High-Speed Train, Rawdah assistance, and guided Ziyarat together in one transparent AED price.',
    keywords: 'All-Inclusive Umrah Package Dubai · Transparent AED Pricing',
  },
  {
    number: '02',
    title: 'Madinah & Makkah Hotels Selected for Family Comfort',
    body: 'Whether you prefer value-driven comfort with our Standard Umrah Package (Diyar Taqwa / Diyar Al Salam in Madinah and Infinity Hotel in Makkah) or elevated hospitality in our Deluxe Umrah Package (Worth Tharwat in Madinah and DoubleTree Jabal Omar in Makkah), every stay is chosen for convenience, cleanliness, and easy mosque access.',
    keywords: 'Makkah & Madinah Hotels · DoubleTree Jabal Omar',
  },
  {
    number: '03',
    title: 'Haramain High-Speed Train Between Both Holy Cities',
    body: 'Traveling with children or senior parents is dramatically easier on the Haramain High-Speed Train. Instead of spending half a day on the highway, your family glides between Madinah and Makkah in comfort, saving energy for Tawaf, Sa’i, and unhurried prayer in Masjid al-Haram.',
    keywords: 'Haramain High-Speed Train Umrah · Family-Friendly Travel',
  },
  {
    number: '04',
    title: 'Umrah Visa, Rawdah Permits & Spiritual Guidance for UAE Pilgrims',
    body: 'Our Dubai-based coordination team handles your Umrah visa paperwork from start to finish, guides you through Al-Rawdah Al-Sharifah scheduling, and hosts a clear pre-departure Umrah lecture. First-time travelers from Dubai, Sharjah, Abu Dhabi, and the Northern Emirates receive step-by-step support.',
    keywords: 'Umrah Visa UAE · Rawdah Assistance · Guided Ziyarat',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is included in these Umrah packages from Dubai?',
    answer:
      'Both Standard and Deluxe Umrah packages include round-trip air ticket (Dubai to Madinah / Jeddah to Dubai), 2 nights in Madinah, 3 nights in Makkah, Haramain High-Speed Train transfer, Umrah visa processing, Rawdah assistance, guided Ziyarat visits in Makkah and Madinah, an Umrah lecture with guidance, and sealed Zamzam water.',
  },
  {
    question: 'Are meals or breakfast included in the packages?',
    answer:
      'Breakfast is not included in either the Standard or Deluxe Umrah package. Hotels in both Madinah and Makkah sit close to family-friendly halal restaurants, bakeries, and food courts.',
  },
  {
    question: 'How much do the Standard and Deluxe Umrah packages cost?',
    answer:
      'The Standard Package is AED 3,700 (Quad), AED 3,900 (Triple), AED 4,200 (Double), and AED 5,500 (Single). The Deluxe Package is AED 4,300 (Quad), AED 4,600 (Triple), AED 5,000 (Double), and AED 7,000 (Single) per adult.',
  },
  {
    question: 'What are the Umrah package rates for children and infants?',
    answer:
      'Across both Standard and Deluxe tiers, a Child Without Bed is AED 3,300 and an Infant is AED 1,200. Children requiring their own dedicated bed follow the selected adult room-sharing rate.',
  },
  {
    question: 'Do you handle Umrah visa processing for UAE residents?',
    answer:
      'Yes. Full Umrah visa processing and documentation guidance are included in every package. Simply register online and our Dubai travel desk will share your passport and residency checklist.',
  },
  {
    question: 'Is this Umrah package suitable for first-time pilgrims and families?',
    answer:
      'Absolutely. Families, seniors, and first-time pilgrims benefit from our pre-departure Umrah lecture, on-ground group coordinator, Rawdah scheduling assistance, and the comfort of the Haramain High-Speed Train between Madinah and Makkah.',
  },
];
