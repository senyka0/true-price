import type { Language, CitySlug } from './translations'

export interface Restaurant {
  id: string
  slug: string
  city: CitySlug
  name: Record<Language, string>
  address: Record<Language, string>
  description: Record<Language, string>
  phones: string[]
  hours: Record<Language, string>
  latitude: number
  longitude: number
  hasWifi: boolean
  hasParking: boolean
  acceptsReservations: boolean
  capacity: number
  imageUrl: string
}

export interface CityPricing {
  currency: string
  weekday: { time: string; label: Record<Language, string>; price: string }[]
  weekend: { time: string; label: Record<Language, string>; price: string }[]
}

export const cityPricing: Record<CitySlug, CityPricing> = {
  kyiv: {
    currency: 'грн',
    weekday: [
      { time: '10:00-14:00', label: { uk: 'Ранок', en: 'Morning', pl: 'Rano' }, price: '60' },
      { time: '14:00-18:00', label: { uk: 'День', en: 'Afternoon', pl: 'Dzień' }, price: '90' },
      { time: '18:00-23:00', label: { uk: 'Вечiр', en: 'Evening', pl: 'Wieczór' }, price: '130' },
    ],
    weekend: [
      { time: '10:00-16:00', label: { uk: 'День', en: 'Day', pl: 'Dzień' }, price: '90' },
      { time: '16:00-23:00', label: { uk: 'Вечiр', en: 'Evening', pl: 'Wieczór' }, price: '130' },
    ],
  },
  kharkiv: {
    currency: 'грн',
    weekday: [
      { time: '11:00-14:00', label: { uk: 'Ранок', en: 'Morning', pl: 'Rano' }, price: '50' },
      { time: '14:00-18:00', label: { uk: 'День', en: 'Afternoon', pl: 'Dzień' }, price: '80' },
      { time: '18:00-23:00', label: { uk: 'Вечiр', en: 'Evening', pl: 'Wieczór' }, price: '120' },
    ],
    weekend: [
      { time: '11:00-16:00', label: { uk: 'День', en: 'Day', pl: 'Dzień' }, price: '80' },
      { time: '16:00-23:00', label: { uk: 'Вечiр', en: 'Evening', pl: 'Wieczór' }, price: '120' },
    ],
  },
  wroclaw: {
    currency: 'zł',
    weekday: [
      { time: '11:00-15:00', label: { uk: 'Ранок', en: 'Morning', pl: 'Rano' }, price: '19' },
      { time: '15:00-18:00', label: { uk: 'День', en: 'Afternoon', pl: 'Dzień' }, price: '29' },
      { time: '18:00-23:00', label: { uk: 'Вечiр', en: 'Evening', pl: 'Wieczór' }, price: '39' },
    ],
    weekend: [
      { time: '11:00-16:00', label: { uk: 'День', en: 'Day', pl: 'Dzień' }, price: '29' },
      { time: '16:00-23:00', label: { uk: 'Вечiр', en: 'Evening', pl: 'Wieczór' }, price: '39' },
    ],
  },
}

export const restaurants: Restaurant[] = [
  // === KYIV ===
  {
    id: 'kyiv-slobidska',
    slug: 'slobidska-1a',
    city: 'kyiv',
    name: {
      uk: 'True Price Slobidska',
      en: 'True Price Slobidska',
      pl: 'True Price Slobidska',
    },
    address: {
      uk: 'вул. Микiльсько-Слобiдська, 1А',
      en: 'Mykilsko-Slobidska St., 1A',
      pl: 'ul. Mykilsko-Slobidska, 1A',
    },
    description: {
      uk: 'Затишний ресторан бiля метро Палац Спорту. Сучасний iнтер\'єр та привiтний персонал.',
      en: 'Cozy restaurant near Palace of Sports metro. Modern interior and friendly staff.',
      pl: 'Przytulna restauracja w pobliżu metra Pałac Sportu. Nowoczesne wnętrze i przyjazny personel.',
    },
    phones: ['+380 95 300 09 93', '+380 98 300 09 93'],
    hours: { uk: 'Пн-Нд: 10:00-23:00', en: 'Mon-Sun: 10:00 AM - 11:00 PM', pl: 'Pon-Nie: 10:00-23:00' },
    latitude: 50.4380,
    longitude: 30.5250,
    hasWifi: true,
    hasParking: false,
    acceptsReservations: true,
    capacity: 120,
    imageUrl: '/images/restaurants/slobidska.jpg',
  },
  {
    id: 'kyiv-vasylkivska',
    slug: 'vasylkivska-62a',
    city: 'kyiv',
    name: {
      uk: 'True Price Vasylkivska',
      en: 'True Price Vasylkivska',
      pl: 'True Price Vasylkivska',
    },
    address: {
      uk: 'вул. Велика Василькiвська, 62а',
      en: 'Velyka Vasylkivska St., 62a',
      pl: 'ul. Velyka Vasylkivska, 62a',
    },
    description: {
      uk: 'Ресторан у самому серцi Києва на однiй iз головних вулиць мiста.',
      en: 'Restaurant in the heart of Kyiv on one of the main streets of the city.',
      pl: 'Restauracja w sercu Kijowa na jednej z głównych ulic miasta.',
    },
    phones: ['+380 95 309 60 50', '+380 97 309 60 50'],
    hours: { uk: 'Пн-Нд: 11:00-23:00', en: 'Mon-Sun: 11:00 AM - 11:00 PM', pl: 'Pon-Nie: 11:00-23:00' },
    latitude: 50.4350,
    longitude: 30.5160,
    hasWifi: true,
    hasParking: false,
    acceptsReservations: true,
    capacity: 100,
    imageUrl: '/images/restaurants/vasylkivska.jpg',
  },
  {
    id: 'kyiv-teatralna',
    slug: 'chykalenka-16',
    city: 'kyiv',
    name: {
      uk: 'True Price Teatralna',
      en: 'True Price Teatralna',
      pl: 'True Price Teatralna',
    },
    address: {
      uk: 'вул. Чикаленка, 16',
      en: 'Chykalenka St., 16',
      pl: 'ul. Chykalenka, 16',
    },
    description: {
      uk: 'Ресторан бiля Театральної площi. Iдеальне мiсце для вечiрнiх зустрiчей.',
      en: 'Restaurant near Teatralna Square. Perfect place for evening gatherings.',
      pl: 'Restauracja w pobliżu Placu Teatralnego. Idealne miejsce na wieczorne spotkania.',
    },
    phones: ['+380 98 489 89 82', '+380 99 489 89 82'],
    hours: { uk: 'Пн-Нд: 11:00-23:00', en: 'Mon-Sun: 11:00 AM - 11:00 PM', pl: 'Pon-Nie: 11:00-23:00' },
    latitude: 50.4455,
    longitude: 30.5177,
    hasWifi: true,
    hasParking: false,
    acceptsReservations: true,
    capacity: 80,
    imageUrl: '/images/restaurants/teatralna.jpg',
  },
  {
    id: 'kyiv-akhmatova',
    slug: 'akhmatovoi-22',
    city: 'kyiv',
    name: {
      uk: 'True Price Akhmatova',
      en: 'True Price Akhmatova',
      pl: 'True Price Akhmatova',
    },
    address: {
      uk: 'вул. Анни Ахматової, 22',
      en: 'Anny Akhmatovoi St., 22',
      pl: 'ul. Anny Achmatowej, 22',
    },
    description: {
      uk: 'Сiмейний ресторан на лiвому березi Києва. Простора зала та дитяча зона.',
      en: 'Family restaurant on Kyiv\'s left bank. Spacious hall and children\'s area.',
      pl: 'Restauracja rodzinna na lewym brzegu Kijowa. Przestronna sala i strefa dziecięca.',
    },
    phones: ['+380 99 062 85 55', '+380 98 062 85 55'],
    hours: { uk: 'Пн-Нд: 11:00-23:00', en: 'Mon-Sun: 11:00 AM - 11:00 PM', pl: 'Pon-Nie: 11:00-23:00' },
    latitude: 50.3983,
    longitude: 30.6175,
    hasWifi: true,
    hasParking: true,
    acceptsReservations: true,
    capacity: 150,
    imageUrl: '/images/restaurants/akhmatova.jpg',
  },
  {
    id: 'kyiv-protasov',
    slug: 'grinchenka-2',
    city: 'kyiv',
    name: {
      uk: 'True Price Protasov',
      en: 'True Price Protasov',
      pl: 'True Price Protasov',
    },
    address: {
      uk: 'вул. Миколи Грiнченка, 2',
      en: 'Mykoly Hrinchenko St., 2',
      pl: 'ul. Mykoły Hrinczenka, 2',
    },
    description: {
      uk: 'Ресторан у Протасовому Яру. Iдеальне мiсце для обiду пiсля прогулянки.',
      en: 'Restaurant in Protasiv Yar. Perfect place for lunch after a walk.',
      pl: 'Restauracja w Protasowim Jarze. Idealne miejsce na lunch po spacerze.',
    },
    phones: ['+380 98 109 99 79', '+380 95 109 99 79'],
    hours: { uk: 'Пн-Нд: 11:00-23:00', en: 'Mon-Sun: 11:00 AM - 11:00 PM', pl: 'Pon-Nie: 11:00-23:00' },
    latitude: 50.4310,
    longitude: 30.4990,
    hasWifi: true,
    hasParking: true,
    acceptsReservations: true,
    capacity: 90,
    imageUrl: '/images/restaurants/protasov.jpg',
  },
  {
    id: 'kyiv-rusanivka',
    slug: 'rusanivska-4',
    city: 'kyiv',
    name: {
      uk: 'True Price Rusanivka',
      en: 'True Price Rusanivka',
      pl: 'True Price Rusanivka',
    },
    address: {
      uk: 'Русанiвська набережна, 4',
      en: 'Rusanivska Embankment, 4',
      pl: 'Nabrzeże Rusaniwskie, 4',
    },
    description: {
      uk: 'Ресторан з чудовим видом на Днiпро. Романтична атмосфера та iзисканi страви.',
      en: 'Restaurant with a beautiful view of the Dnipro River. Romantic atmosphere and exquisite dishes.',
      pl: 'Restauracja z pięknym widokiem na Dniepr. Romantyczna atmosfera i wykwintne dania.',
    },
    phones: ['+380 67 813 00 09', '+380 50 813 00 09'],
    hours: { uk: 'Пн-Нд: 11:00-23:00', en: 'Mon-Sun: 11:00 AM - 11:00 PM', pl: 'Pon-Nie: 11:00-23:00' },
    latitude: 50.4475,
    longitude: 30.5700,
    hasWifi: true,
    hasParking: true,
    acceptsReservations: true,
    capacity: 110,
    imageUrl: '/images/restaurants/rusanivka.jpg',
  },

  // === KHARKIV ===
  {
    id: 'kharkiv-divisions',
    slug: 'kharkivskykh-dyviziy-14',
    city: 'kharkiv',
    name: {
      uk: 'True Price Kharkiv Divisions',
      en: 'True Price Kharkiv Divisions',
      pl: 'True Price Charków Divisions',
    },
    address: {
      uk: 'Харкiвських Дивiзiй, 14',
      en: 'Kharkivskykh Dyviziy, 14',
      pl: 'Charkowskich Dywizji, 14',
    },
    description: {
      uk: 'Просторий ресторан з великою залою. Популярне мiсце для корпоративiв.',
      en: 'Spacious restaurant with a large hall. Popular venue for corporate events.',
      pl: 'Przestronna restauracja z dużą salą. Popularne miejsce na spotkania firmowe.',
    },
    phones: ['+380 57 704 77 07'],
    hours: { uk: 'Пн-Нд: 11:00-23:00', en: 'Mon-Sun: 11:00 AM - 11:00 PM', pl: 'Pon-Nie: 11:00-23:00' },
    latitude: 49.9680,
    longitude: 36.2730,
    hasWifi: true,
    hasParking: true,
    acceptsReservations: true,
    capacity: 140,
    imageUrl: '/images/restaurants/divisions.jpg',
  },
  {
    id: 'kharkiv-klochkivska',
    slug: 'klochkivska-109',
    city: 'kharkiv',
    name: {
      uk: 'True Price Klochkivska',
      en: 'True Price Klochkivska',
      pl: 'True Price Klochkivska',
    },
    address: {
      uk: 'Клочкiвська, 109',
      en: 'Klochkivska St., 109',
      pl: 'ul. Kłoczkiwska, 109',
    },
    description: {
      uk: 'Затишний ресторан у житловому районi. Чудовий вибiр для сiмейного обiду.',
      en: 'Cozy restaurant in a residential area. Excellent choice for a family lunch.',
      pl: 'Przytulna restauracja w dzielnicy mieszkalnej. Doskonały wybór na rodzinny obiad.',
    },
    phones: ['+380 57 704 77 08'],
    hours: { uk: 'Пн-Нд: 11:00-23:00', en: 'Mon-Sun: 11:00 AM - 11:00 PM', pl: 'Pon-Nie: 11:00-23:00' },
    latitude: 50.0005,
    longitude: 36.2670,
    hasWifi: true,
    hasParking: false,
    acceptsReservations: true,
    capacity: 80,
    imageUrl: '/images/restaurants/klochkivska.jpg',
  },
  {
    id: 'kharkiv-yuvileynyy',
    slug: 'yuvileynyy-56',
    city: 'kharkiv',
    name: {
      uk: 'True Price Yuvileynyy',
      en: 'True Price Yuvileynyy',
      pl: 'True Price Yuvileynyy',
    },
    address: {
      uk: 'Ювiлейний, 56',
      en: 'Yuvileynyy Ave., 56',
      pl: 'Al. Jubileuszowa, 56',
    },
    description: {
      uk: 'Сучасний ресторан з авторським дизайном та великою терасою.',
      en: 'Modern restaurant with author\'s design and a large terrace.',
      pl: 'Nowoczesna restauracja z autorskim projektem i dużym tarasem.',
    },
    phones: ['+380 57 704 77 09'],
    hours: { uk: 'Пн-Нд: 11:00-23:00', en: 'Mon-Sun: 11:00 AM - 11:00 PM', pl: 'Pon-Nie: 11:00-23:00' },
    latitude: 49.9530,
    longitude: 36.2450,
    hasWifi: true,
    hasParking: true,
    acceptsReservations: true,
    capacity: 100,
    imageUrl: '/images/restaurants/yuvileynyy.jpg',
  },
  {
    id: 'kharkiv-sumska',
    slug: 'sumska-37b',
    city: 'kharkiv',
    name: {
      uk: 'True Price Sumska',
      en: 'True Price Sumska',
      pl: 'True Price Sumska',
    },
    address: {
      uk: 'Сумська, 37б',
      en: 'Sumska St., 37b',
      pl: 'ul. Sumska, 37b',
    },
    description: {
      uk: 'Флагманський ресторан мережi у Харковi на головнiй вулицi мiста.',
      en: 'Flagship restaurant of the chain in Kharkiv on the main street of the city.',
      pl: 'Flagowa restauracja sieci w Charkowie przy głównej ulicy miasta.',
    },
    phones: ['+380 57 704 77 10'],
    hours: { uk: 'Пн-Нд: 11:00-23:00', en: 'Mon-Sun: 11:00 AM - 11:00 PM', pl: 'Pon-Nie: 11:00-23:00' },
    latitude: 49.9935,
    longitude: 36.2304,
    hasWifi: true,
    hasParking: false,
    acceptsReservations: true,
    capacity: 120,
    imageUrl: '/images/restaurants/sumska.jpg',
  },

  // === WROCLAW ===
  {
    id: 'wroclaw-rynek',
    slug: 'rynek-17',
    city: 'wroclaw',
    name: {
      uk: 'True Price Rynek',
      en: 'True Price Rynek',
      pl: 'True Price Rynek',
    },
    address: {
      uk: 'Ринок 17, Вроцлав',
      en: 'Rynek 17, Wroclaw',
      pl: 'Rynek 17, Wrocław',
    },
    description: {
      uk: 'Ресторан у самому серцi Вроцлава на iсторичнiй Ринковiй площi.',
      en: 'Restaurant in the heart of Wroclaw on the historic Market Square.',
      pl: 'Restauracja w samym sercu Wrocławia na historycznym Rynku.',
    },
    phones: ['+48 71 366 36 36'],
    hours: { uk: 'Пн-Нд: 11:00-23:00', en: 'Mon-Sun: 11:00 AM - 11:00 PM', pl: 'Pon-Nie: 11:00-23:00' },
    latitude: 51.1100,
    longitude: 17.0320,
    hasWifi: true,
    hasParking: false,
    acceptsReservations: true,
    capacity: 100,
    imageUrl: '/images/restaurants/rynek.jpg',
  },
  {
    id: 'wroclaw-swidnicka',
    slug: 'swidnicka-25',
    city: 'wroclaw',
    name: {
      uk: 'True Price Swidnicka',
      en: 'True Price Swidnicka',
      pl: 'True Price Świdnicka',
    },
    address: {
      uk: 'вул. Свiднiцька, 25, Вроцлав',
      en: 'Swidnicka St., 25, Wroclaw',
      pl: 'ul. Świdnicka 25, Wrocław',
    },
    description: {
      uk: 'Ресторан на однiй iз найпопулярнiших вулиць Вроцлава.',
      en: 'Restaurant on one of the most popular streets of Wroclaw.',
      pl: 'Restauracja na jednej z najpopularniejszych ulic Wrocławia.',
    },
    phones: ['+48 71 366 36 37'],
    hours: { uk: 'Пн-Нд: 11:00-23:00', en: 'Mon-Sun: 11:00 AM - 11:00 PM', pl: 'Pon-Nie: 11:00-23:00' },
    latitude: 51.1055,
    longitude: 17.0310,
    hasWifi: true,
    hasParking: true,
    acceptsReservations: true,
    capacity: 80,
    imageUrl: '/images/restaurants/swidnicka.jpg',
  },
  {
    id: 'wroclaw-olawska',
    slug: 'olawska-10',
    city: 'wroclaw',
    name: {
      uk: 'True Price Olawska',
      en: 'True Price Olawska',
      pl: 'True Price Oławska',
    },
    address: {
      uk: 'вул. Олавська, 10, Вроцлав',
      en: 'Olawska St., 10, Wroclaw',
      pl: 'ul. Oławska 10, Wrocław',
    },
    description: {
      uk: 'Новий ресторан мережi з сучасним дизайном та великою терасою.',
      en: 'New restaurant in the chain with modern design and a large terrace.',
      pl: 'Nowa restauracja sieci z nowoczesnym designem i dużym tarasem.',
    },
    phones: ['+48 71 366 36 38'],
    hours: { uk: 'Пн-Нд: 11:00-23:00', en: 'Mon-Sun: 11:00 AM - 11:00 PM', pl: 'Pon-Nie: 11:00-23:00' },
    latitude: 51.1040,
    longitude: 17.0370,
    hasWifi: true,
    hasParking: false,
    acceptsReservations: true,
    capacity: 70,
    imageUrl: '/images/restaurants/olawska.jpg',
  },
]

export function getRestaurantsByCity(city: CitySlug): Restaurant[] {
  return restaurants.filter(r => r.city === city)
}

export function getRestaurantBySlug(slug: string): Restaurant | undefined {
  return restaurants.find(r => r.slug === slug)
}

export function getRestaurantByCityAndSlug(city: CitySlug, slug: string): Restaurant | undefined {
  return restaurants.find(r => r.city === city && r.slug === slug)
}

export function getAllSlugs(): { city: CitySlug; slug: string }[] {
  return restaurants.map(r => ({ city: r.city, slug: r.slug }))
}

export function getDeliveryUrl(city: CitySlug | null): string {
  if (city === 'wroclaw') return 'https://dostavka.trueprice.pl'
  return 'https://dostavka.trueprice.ua'
}
