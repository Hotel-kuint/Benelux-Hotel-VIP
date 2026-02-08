
import React from 'react';
import { Room, Landmark, GalleryItem } from './types';

export const TRANSLATIONS = {
  sq: {
    heroTitle: "Eksperienca juaj VIP fillon këtu",
    heroSubtitle: "Benelux Hotel - Luks dhe Rehati në Zemër të Pejës",
    checkIn: "Koha e hyrjes: 14:00",
    checkOut: "Koha e daljes: 11:00",
    highlights: "Pikat Kryesore",
    rooms: "Dhomat",
    gallery: "Galeria",
    about: "Rreth nesh",
    contact: "Kontakt",
    reserveNow: "Rezervo Tani",
    callNow: "Thirr Tani",
    partners: "Partnerët Tanë",
    landmarks: "Vendet më të afërta",
    exceptional: "Jashtëzakonshme",
    locationRating: "Vlerësimi i lokacionit",
    animatedFeature: "Animoni Fotot tuaja",
    animatedDesc: "Përdorni AI tonë premium për t'i dhënë jetë kujtimeve tuaja.",
    facilities: "Pajisjet më të njohura",
    additionalFacilities: "Pajisje të tjera",
    standardRoom: "Dhomë Dyshe Standarde",
    familyDouble: "Dhomë Dyshe Familjare",
    familyJunior: "Suite Junior Familjare",
    familySuite: "Suite Familjare me Ballkon",
    aboutText: "I ndodhur në mënyrë të përshtatshme në pjesën e Pejës, kjo pronë ju vendos pranë atraksioneve dhe opsioneve interesante të ngrënies.",
    diningTitle: "Caffe Pascucci",
    cuisine: "Kuzhina",
    openFor: "Hapur për",
    ambience: "Ambienti",
    dietary: "Opsionet dietike"
  },
  en: {
    heroTitle: "Your VIP Experience Starts Here",
    heroSubtitle: "Benelux Hotel - Luxury and Comfort in the Heart of Peja",
    checkIn: "Check-in time: 2:00 PM",
    checkOut: "Check-out time: 11:00 AM",
    highlights: "Highlights",
    rooms: "Rooms",
    gallery: "Gallery",
    about: "About Us",
    contact: "Contact",
    reserveNow: "Book Now",
    callNow: "Call Now",
    partners: "Our Partners",
    landmarks: "Closest Landmarks",
    exceptional: "Exceptional",
    locationRating: "Location rating score",
    animatedFeature: "Animate Your Photos",
    animatedDesc: "Use our premium AI to bring your memories to life.",
    facilities: "Most popular facilities",
    additionalFacilities: "Other facilities",
    standardRoom: "Standard Double Room",
    familyDouble: "Family Double Room",
    familyJunior: "Family Junior Suite",
    familySuite: "Family Suite with Balcony",
    aboutText: "Conveniently situated in the Peje part of Peje, this property puts you close to attractions and interesting dining options.",
    diningTitle: "Caffe Pascucci",
    cuisine: "Cuisine",
    openFor: "Open for",
    ambience: "Ambience",
    dietary: "Dietary options"
  },
  de: {
    heroTitle: "Ihr VIP-Erlebnis beginnt hier",
    heroSubtitle: "Benelux Hotel - Luxus und Komfort im Herzen von Peja",
    checkIn: "Check-in Zeit: 14:00 Uhr",
    checkOut: "Check-out Zeit: 11:00 Uhr",
    highlights: "Highlights",
    rooms: "Zimmer",
    gallery: "Galerie",
    about: "Über uns",
    contact: "Kontakt",
    reserveNow: "Jetzt reservieren",
    callNow: "Jetzt anrufen",
    partners: "Unsere Partner",
    landmarks: "Nächste Sehenswürdigkeiten",
    exceptional: "Außergewöhnlich",
    locationRating: "Bewertung der Lage",
    animatedFeature: "Animieren Sie Ihre Fotos",
    animatedDesc: "Nutzen Sie unsere Premium-KI, um Ihre Erinnerungen zum Leben zu erwecken.",
    facilities: "Beliebteste Einrichtungen",
    additionalFacilities: "Weitere Einrichtungen",
    standardRoom: "Standard-Doppelzimmer",
    familyDouble: "Familien-Doppelzimmer",
    familyJunior: "Familien-Junior-Suite",
    familySuite: "Familien-Suite mit Balkon",
    aboutText: "Günstig im Teil von Peje gelegen, bietet Ihnen diese Unterkunft die Nähe zu Sehenswürdigkeiten und interessanten Speisemöglichkeiten.",
    diningTitle: "Caffe Pascucci",
    cuisine: "Küche",
    openFor: "Offen für",
    ambience: "Ambiente",
    dietary: "Ernährungsoptionen"
  }
};

export const POPULAR_FACILITIES = [
  { name: { sq: "Parking falas", en: "Free parking", de: "Kostenlose Parkplätze" }, icon: "🚗" },
  { name: { sq: "Wifi falas", en: "Free Wifi", de: "Kostenloses WLAN" }, icon: "📶" },
  { name: { sq: "Dhoma jo-duhanpirëse", en: "Non-smoking rooms", de: "Nichtraucherzimmer" }, icon: "🚭" },
  { name: { sq: "Shërbimi në dhomë", en: "Room service", de: "Zimmerservice" }, icon: "🛎️" },
  { name: { sq: "Restorant", en: "Restaurant", de: "Restaurant" }, icon: "🍽️" },
  { name: { sq: "Dhoma familjare", en: "Family rooms", de: "Familienzimmer" }, icon: "👨‍👩‍👧‍👦" },
  { name: { sq: "Makinë çaji/kafeje në të gjitha dhomat", en: "Tea/Coffee Maker in All Rooms", de: "Tee-/Kaffeemaschine in allen Zimmern" }, icon: "☕" },
  { name: { sq: "Bar", en: "Bar", de: "Bar" }, icon: "🍸" }
];

export const ALL_FACILITIES = [
  "Shower", "Safe", "Toilet", "Towels", "TV", "Refrigerator", "Tea/Coffee maker", 
  "Heating", "Fan", "Extra long beds (> 6.5 ft)", "Electric kettle", "Dining table", 
  "Upper floors accessible by elevator", "Clothes rack", "Toilet paper", 
  "Entire unit wheelchair accessible", "Hand sanitizer"
];

export const LANDMARKS: Landmark[] = [
  { name: "Pec Train Station", distance: "1.6 km" },
  { name: "Pristina International Airport", distance: "61.6 km" },
  { name: "Podgorica Airport", distance: "91.2 km" },
  { name: "Kraljevo-Lađevci Airport", distance: "131.0 km" },
  { name: "Tivat Airport", distance: "131.4 km" }
];

export const ROOMS: Room[] = [
  {
    id: "std-double",
    name: { sq: "Dhomë Dyshe Standarde", en: "Standard Double Room", de: "Standard-Doppelzimmer" },
    image: "https://i.ibb.co/d4C5NcS9/313124171.jpg",
    size: "27 m² / 291 ft²",
    maxAdults: 2,
    beds: { sq: "1 krevat mbretëreshë", en: "1 queen bed", de: "1 Queensize-Bett" },
    features: ["Wi-Fi", "Air Conditioning", "Balcony", "Minibar", "Electric Kettle", "Private Bathroom"],
    view: { sq: "Pamje nga jashtë", en: "Outdoor view", de: "Außenansicht" }
  },
  {
    id: "fam-double",
    name: { sq: "Dhomë Dyshe Familjare", en: "Family Double Room", de: "Familien-Doppelzimmer" },
    image: "https://i.ibb.co/RkGtGd0C/313125679.jpg",
    size: "38 m² / 409 ft²",
    maxAdults: 4,
    beds: { sq: "2 krevate teke dhe 1 krevat mbretëreshë", en: "2 single beds and 1 queen bed", de: "2 Einzelbetten und 1 Queensize-Bett" },
    features: ["Wi-Fi", "Air Conditioning", "Fits groups", "Minibar", "Flat screen TV"],
    view: { sq: "Pamje nga jashtë", en: "Outdoor view", de: "Außenansicht" }
  },
  {
    id: "fam-junior",
    name: { sq: "Suite Junior Familjare", en: "Family Junior Suite", de: "Familien-Junior-Suite" },
    image: "https://i.ibb.co/pjrrNkB9/313125679.jpg",
    size: "64 m² / 689 ft²",
    maxAdults: 4,
    beds: { sq: "2 krevate teke dhe 1 krevat mbretëreshë", en: "2 single beds and 1 queen bed", de: "2 Einzelbetten und 1 Queensize-Bett" },
    features: ["Mountain view", "Coffee/tea maker", "Full kitchen", "Air conditioning"],
    view: { sq: "Pamje nga mali", en: "Mountain view", de: "Bergblick" }
  },
  {
    id: "fam-suite",
    name: { sq: "Suite Familjare me Ballkon", en: "Family Suite with Balcony", de: "Familien-Suite mit Balkon" },
    image: "https://i.ibb.co/pjrrNkB9/313125679.jpg",
    size: "90 m² / 969 ft²",
    maxAdults: 4,
    beds: { sq: "2 krevate teke dhe 1 krevat mbretëreshë", en: "2 single beds and 1 queen bed", de: "2 Einzelbetten und 1 Queensize-Bett" },
    features: ["Large balcony", "Mountain view", "Dining table", "Microwave", "Sofa"],
    view: { sq: "Pamje nga mali", en: "Mountain view", de: "Bergblick" }
  }
];

export const GALLERY: GalleryItem[] = [
  // Rooms
  { id: 1, url: "https://i.ibb.co/d49qXRsd/313121422.jpg", category: 'rooms' },
  { id: 2, url: "https://i.ibb.co/DPmPYDPg/313121791.jpg", category: 'rooms' },
  { id: 3, url: "https://i.ibb.co/60fSHQCw/313122583.jpg", category: 'rooms' },
  { id: 4, url: "https://i.ibb.co/8DtW22Gn/313122585.jpg", category: 'rooms' },
  { id: 5, url: "https://i.ibb.co/qYdFPZfy/313124123.jpg", category: 'rooms' },
  { id: 6, url: "https://i.ibb.co/yctRSQXH/313124171.jpg", category: 'rooms' },
  { id: 7, url: "https://i.ibb.co/pjrrNkB9/313125679.jpg", category: 'rooms' },
  { id: 8, url: "https://i.ibb.co/Y4t7FvbK/313125698.jpg", category: 'rooms' },
  // Views
  { id: 9, url: "https://i.ibb.co/6cdkRf2Y/312781298.jpg", category: 'views' },
  { id: 10, url: "https://i.ibb.co/Rp9LJ0tT/313034953.jpg", category: 'views' },
  { id: 11, url: "https://i.ibb.co/nqQ4X2CV/313121969.jpg", category: 'views' },
  // Facilities
  { id: 12, url: "https://i.ibb.co/20jRvcbh/313122723.jpg", category: 'facilities' },
  { id: 13, url: "https://i.ibb.co/yctRSQXH/313124171.jpg", category: 'facilities' },
  { id: 14, url: "https://i.ibb.co/Rpfy73TH/313126922.jpg", category: 'facilities' },
  { id: 15, url: "https://i.ibb.co/QFf9hG4J/313127504.jpg", category: 'facilities' },
  { id: 16, url: "https://i.ibb.co/VZKH2wy/313128712.jpg", category: 'facilities' },
  { id: 17, url: "https://i.ibb.co/spjzJG2N/313129397.jpg", category: 'facilities' },
  { id: 18, url: "https://i.ibb.co/gFztFTTB/313130787.jpg", category: 'facilities' },
  { id: 19, url: "https://i.ibb.co/JjncyLxn/313130864.jpg", category: 'facilities' },
  { id: 20, url: "https://i.ibb.co/27YqBPzm/313136501.jpg", category: 'facilities' },
  // Dining
  { id: 21, url: "https://i.ibb.co/xqFCcpbf/313130926.jpg", category: 'dining' },
  { id: 22, url: "https://i.ibb.co/mY10bYm/313133453.jpg", category: 'dining' },
  { id: 23, url: "https://i.ibb.co/5XB3k35s/313133458.jpg", category: 'dining' },
  { id: 24, url: "https://i.ibb.co/fdrh6TrG/313135876.jpg", category: 'dining' }
];
