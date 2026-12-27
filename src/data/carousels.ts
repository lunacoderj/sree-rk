export interface CarouselSlide {
  id: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
  serviceSlug?: string;
}

export const DESKTOP_CAROUSEL_SLIDES: CarouselSlide[] = [
  {
    id: 'desktop-display',
    title: 'Display & Screen Replacement',
    caption: 'Bright, responsive screen replacements fitted with care at budget-friendly prices.',
    image: '/images/carousel-desktop/slide-1-display-battery.webp',
    alt: 'Indian technician fitting a smartphone display screen on a bright blue repair mat',
    serviceSlug: 'display-screen-replacement',
  },
  {
    id: 'desktop-motherboard',
    title: 'Microscope Motherboard Diagnosis',
    caption: 'Precision IC-level troubleshooting under our trinocular stereo microscope.',
    image: '/images/carousel-desktop/slide-2-motherboard-microscope.webp',
    alt: 'Smartphone motherboard repair under trinocular microscope in Indian service workshop',
    serviceSlug: 'motherboard-ic-level-repair',
  },
  {
    id: 'desktop-shop',
    title: 'Welcoming Tagarapuvalasa Store',
    caption: 'Clean, well-equipped service counter & full range of mobile accessories.',
    image: '/images/carousel-desktop/slide-3-water-motherboard.webp',
    alt: 'Bright sunlit South Indian mobile repair and accessories shop interior with brass lamp',
  },
  {
    id: 'desktop-charging',
    title: 'Charging Port Micro-Soldering',
    caption: 'Accurate USB-C connector repair and charging diagnostics.',
    image: '/images/carousel-desktop/slide-4-charging-camera.webp',
    alt: 'Close-up precision soldering on smartphone USB-C charging port board',
    serviceSlug: 'charging-port-repair',
  },
  {
    id: 'desktop-trust',
    title: 'Many Happy Customers Served',
    caption: 'Certified Android Technician with 5+ years of honest, friendly local service.',
    image: '/images/carousel-desktop/slide-5-technician-workstation.webp',
    alt: 'Friendly smiling Indian technician handing repaired smartphone to happy customer',
  },
];

export const MOBILE_CAROUSEL_SLIDES: CarouselSlide[] = [
  {
    id: 'mobile-display',
    title: 'Clean Screen Replacements',
    caption: 'Accurate display replacement tested for touch and brightness.',
    image: '/images/carousel-mobile/slide-1-display-portrait.webp',
    alt: 'Indian technician holding newly fitted smartphone screen in bright mobile shop',
    serviceSlug: 'display-screen-replacement',
  },
  {
    id: 'mobile-motherboard',
    title: 'Precision Motherboard Care',
    caption: 'Microscope inspection and SMD rework for board-level issues.',
    image: '/images/carousel-mobile/slide-2-motherboard-portrait.webp',
    alt: 'Motherboard inspection under bright microscope lamp',
    serviceSlug: 'motherboard-ic-level-repair',
  },
  {
    id: 'mobile-battery',
    title: 'Safe Battery Replacement',
    caption: 'Fresh compatible batteries tested for stable daily backup.',
    image: '/images/carousel-mobile/slide-3-battery-portrait.webp',
    alt: 'Gloved technician installing new smartphone battery carefully',
    serviceSlug: 'battery-replacement',
  },
  {
    id: 'mobile-water',
    title: 'Water Damage Recovery',
    caption: 'Ultrasonic deep board cleaning and honest inspection.',
    image: '/images/carousel-mobile/slide-4-water-portrait.webp',
    alt: 'Technician cleaning water-damaged motherboard beside ultrasonic cleaner',
    serviceSlug: 'water-damage-service',
  },
  {
    id: 'mobile-customer',
    title: 'Many Happy Customers',
    caption: 'Trusted Tagarapuvalasa mobile care at budget-friendly prices.',
    image: '/images/carousel-mobile/slide-5-customer-portrait.webp',
    alt: 'Smiling Indian technician handing repaired phone to happy customer',
  },
];
