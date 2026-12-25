export interface CarouselSlide {
  id: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
  serviceQuery?: string;
}

export const DESKTOP_CAROUSEL_SLIDES: CarouselSlide[] = [
  {
    id: 'desktop-display-battery',
    title: 'Display & Battery Replacement',
    caption: 'Screen replacements and dependable battery servicing for supported smartphone models.',
    image: '/images/carousel-desktop/slide-1-display-battery.webp',
    alt: 'Display screen replacement and battery replacement services at Sree RK Mobile Service',
    serviceQuery: 'Display / Screen Replacement',
  },
  {
    id: 'desktop-motherboard-microscope',
    title: 'Precision Motherboard Diagnosis',
    caption: 'Careful board-level inspection under a professional trinocular microscope.',
    image: '/images/carousel-desktop/slide-2-motherboard-microscope.webp',
    alt: 'Technician inspecting smartphone motherboard under trinocular microscope',
    serviceQuery: 'Motherboard & IC-Level Repair',
  },
  {
    id: 'desktop-water-motherboard',
    title: 'Water Damage & IC-Level Repair',
    caption: 'Ultrasonic cleaning, assessment and component-level troubleshooting.',
    image: '/images/carousel-desktop/slide-3-water-motherboard.webp',
    alt: 'Water damage cleaning and IC-level motherboard repair services',
    serviceQuery: 'Water Damage Service',
  },
  {
    id: 'desktop-charging-camera',
    title: 'Charging Port & Camera Repair',
    caption: 'Restoring reliable charging connections and crisp front or rear camera performance.',
    image: '/images/carousel-desktop/slide-4-charging-camera.webp',
    alt: 'Charging port repair and smartphone camera repair services',
    serviceQuery: 'Charging Port Repair',
  },
  {
    id: 'desktop-technician-workstation',
    title: 'Real Technician & Workshop Setup',
    caption: 'Android-certified technician with 5+ years of practical experience in Tagarapuvalasa.',
    image: '/images/carousel-desktop/slide-5-technician-workstation.webp',
    alt: 'Android-certified technician seated beside trinocular microscope at Sree RK workshop',
    serviceQuery: 'General Mobile Repair Enquiry',
  },
];

export const MOBILE_CAROUSEL_SLIDES: CarouselSlide[] = [
  {
    id: 'mobile-all-repairs',
    title: 'All Types of Mobile Repairs',
    caption: 'Display, battery, charging, audio, camera, software and motherboard servicing.',
    image: '/images/carousel-mobile/slide-1-all-repairs.webp',
    alt: 'Sree RK mobile repair services overview poster for Tagarapuvalasa',
    serviceQuery: 'General Mobile Repair Enquiry',
  },
  {
    id: 'mobile-advanced-setup',
    title: 'Our Advanced Repair Setup',
    caption: 'Microscope, SMD rework station, DC power supply, ultrasonic cleaner and LCD separator.',
    image: '/images/carousel-mobile/slide-2-advanced-setup.webp',
    alt: 'Advanced mobile repair equipment setup at Sree RK Mobile Service & Accessories',
    serviceQuery: 'Motherboard & IC-Level Repair',
  },
  {
    id: 'mobile-accessories',
    title: 'Repairs & Mobile Accessories',
    caption: 'Headphones, earbuds, chargers, cables, stands, cases and screen guards available.',
    image: '/images/carousel-mobile/slide-3-accessories-repair.webp',
    alt: 'Mobile repair services and accessories lineup at Sree RK',
    serviceQuery: 'Mobile Accessories Enquiry',
  },
  {
    id: 'mobile-quality-service',
    title: 'Quality, Budget-Friendly Care',
    caption: 'Reliable servicing at reasonable prices with an Android-certified technician.',
    image: '/images/carousel-mobile/slide-4-quality-service.webp',
    alt: 'Budget-friendly trusted mobile repair services poster',
    serviceQuery: 'General Mobile Repair Enquiry',
  },
  {
    id: 'mobile-technician-workshop',
    title: 'Meet Your Repair Workstation',
    caption: 'Real technician backed by over 5 years of experience and precision repair tools.',
    image: '/images/carousel-mobile/slide-5-technician-workshop.webp',
    alt: 'Microscope repair close-up and Sree RK technician at workshop desk',
    serviceQuery: 'General Mobile Repair Enquiry',
  },
];
