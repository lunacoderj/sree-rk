export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  icon:
    | 'smartphone'
    | 'battery-charging'
    | 'plug-zap'
    | 'camera'
    | 'volume-2'
    | 'settings'
    | 'droplet'
    | 'cpu';
  accent: string;
  shortDescription: string;
  detailedDescription: string;
  symptoms: string[];
  /** Cropped banner from the client's 1st services collage (top repeated logo removed). */
  bgImage: string;
  /** Exact thumbnail cropped from the client's 2nd desktop hero image. */
  heroThumb: string;
  /** Exact full tile (2x Lanczos) from the client's 1st services collage. */
  cardImage: string;
  ctaLabel: string;
  whatsappServiceLabel: string;
  heroHotspot: {
    leftPct: number;
    widthPct: number;
  };
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'display-screen',
    slug: 'display-screen',
    title: 'Display & Screen Replacement',
    shortTitle: 'Display Repair',
    icon: 'smartphone',
    accent: '#0ea5e9',
    shortDescription:
      'Cracked screens, touch problems, display lines, black screens and display-related faults.',
    detailedDescription:
      'Has your mobile screen cracked or stopped responding to touch? Sree RK provides display inspection and screen replacement services for supported smartphone models. Our technician checks the issue carefully and helps identify a suitable repair solution at a budget-friendly cost.',
    symptoms: [
      'Broken or cracked display glass',
      'Touchscreen not responding properly',
      'Display lines, dots or flickering',
      'Black or blank screen after a drop',
    ],
    bgImage: '/images/services/display-screen-bg.webp',
    heroThumb: '/images/services/display-screen-hero-thumb.webp',
    cardImage: '/images/services/display-screen-card.webp',
    ctaLabel: 'Enquire About Screen Repair',
    whatsappServiceLabel: 'Display / Screen Replacement',
    heroHotspot: { leftPct: 2.7, widthPct: 11.4 },
  },
  {
    id: 'battery-replacement',
    slug: 'battery-replacement',
    title: 'Battery Replacement',
    shortTitle: 'Battery Repair',
    icon: 'battery-charging',
    accent: '#22c55e',
    shortDescription:
      'Battery draining quickly, swelling, charging retention problems and battery-related faults.',
    detailedDescription:
      'If your phone struggles to hold charge or shuts down unexpectedly, we test the battery health and charging draw before recommending a replacement. Compatible battery replacements help restore dependable daily backup for supported models.',
    symptoms: [
      'Battery draining quickly during normal use',
      'Swollen or bulging battery warning signs',
      'Phone shutting down before reaching zero percent',
      'Inconsistent charging percentage readings',
    ],
    bgImage: '/images/services/battery-bg.webp',
    heroThumb: '/images/services/battery-hero-thumb.webp',
    cardImage: '/images/services/battery-card.webp',
    ctaLabel: 'Enquire About Battery Repair',
    whatsappServiceLabel: 'Battery Replacement',
    heroHotspot: { leftPct: 14.5, widthPct: 11.4 },
  },
  {
    id: 'charging-port',
    slug: 'charging-port',
    title: 'Charging Port Repair',
    shortTitle: 'Charging Repair',
    icon: 'plug-zap',
    accent: '#f59e0b',
    shortDescription:
      'Loose charging connections, slow charging, charging failures and USB port problems.',
    detailedDescription:
      'A loose or damaged charging port can stop your smartphone from powering up reliably. We inspect the port, charging flex and power rails using diagnostic tools to determine whether cleaning, micro-soldering or port replacement is required.',
    symptoms: [
      'Phone not charging when plugged in',
      'Loose cable fit or angle-dependent charging',
      'Repeated charging interruptions',
      'Slow charging or data-transfer failures',
    ],
    bgImage: '/images/services/charging-port-bg.webp',
    heroThumb: '/images/services/charging-port-hero-thumb.webp',
    cardImage: '/images/services/charging-port-card.webp',
    ctaLabel: 'Enquire About Charging Repair',
    whatsappServiceLabel: 'Charging Port Repair',
    heroHotspot: { leftPct: 26.3, widthPct: 11.4 },
  },
  {
    id: 'camera-repair',
    slug: 'camera-repair',
    title: 'Camera Repair',
    shortTitle: 'Camera Repair',
    icon: 'camera',
    accent: '#8b5cf6',
    shortDescription:
      'Camera malfunction, focusing issues, blurry camera output and lens-related faults.',
    detailedDescription:
      'Blurry photos, black camera screens or autofocus failures can result from damaged lens glass or faulty camera modules. We diagnose front and rear camera hardware and advise suitable replacement options subject to model and parts availability.',
    symptoms: [
      'Camera app not opening or showing black screen',
      'Blurry images or spots on photos',
      'Autofocus failure or shaking lens',
      'Cracked camera glass protecting the sensor',
    ],
    bgImage: '/images/services/camera-bg.webp',
    heroThumb: '/images/services/camera-hero-thumb.webp',
    cardImage: '/images/services/camera-card.webp',
    ctaLabel: 'Enquire About Camera Repair',
    whatsappServiceLabel: 'Camera Repair',
    heroHotspot: { leftPct: 38.1, widthPct: 11.4 },
  },
  {
    id: 'speaker-mic',
    slug: 'speaker-mic',
    title: 'Speaker & Microphone Repair',
    shortTitle: 'Speaker & Mic',
    icon: 'volume-2',
    accent: '#06b6d4',
    shortDescription:
      'Low sound, no audio, crackling speakers, microphone issues and calling audio problems.',
    detailedDescription:
      'Difficulty hearing callers or having others hear you clearly is often caused by dust buildup, moisture damage or faulty earpiece, ringer or microphone components. We inspect the full audio path before carrying out any repair.',
    symptoms: [
      'Low, distorted or no sound from speaker',
      'Caller unable to hear your voice clearly',
      'Earpiece audio cutting out during calls',
      'Microphone not working in recordings',
    ],
    bgImage: '/images/services/speaker-mic-bg.webp',
    heroThumb: '/images/services/speaker-mic-hero-thumb.webp',
    cardImage: '/images/services/speaker-mic-card.webp',
    ctaLabel: 'Enquire About Audio Repair',
    whatsappServiceLabel: 'Speaker & Microphone Repair',
    heroHotspot: { leftPct: 49.9, widthPct: 11.4 },
  },
  {
    id: 'software-unlock',
    slug: 'software-unlock',
    title: 'Software & Unlock Services',
    shortTitle: 'Software & Unlock',
    icon: 'settings',
    accent: '#10b981',
    shortDescription:
      'Software troubleshooting, OS issues, boot problems and supported unlocking with ownership verification.',
    detailedDescription:
      'From stuck boot loops and system crashes to software updates and supported unlocking services, our Android-certified technician handles software diagnostics carefully. Unlocking services are provided strictly with appropriate ownership verification.',
    symptoms: [
      'Phone stuck on logo or boot loop',
      'Frequent restarts, freezes or app crashes',
      'Operating system or update errors',
      'Supported unlocking (with ownership verification)',
    ],
    bgImage: '/images/services/software-unlock-bg.webp',
    heroThumb: '/images/services/software-unlock-hero-thumb.webp',
    cardImage: '/images/services/software-unlock-card.webp',
    ctaLabel: 'Enquire About Software Service',
    whatsappServiceLabel: 'Software & Unlock Services',
    heroHotspot: { leftPct: 61.7, widthPct: 11.4 },
  },
  {
    id: 'water-damage',
    slug: 'water-damage',
    title: 'Water Damage Service',
    shortTitle: 'Water Damage',
    icon: 'droplet',
    accent: '#3b82f6',
    shortDescription:
      'Inspection, ultrasonic board cleaning and repair assessment for liquid-damaged mobile devices.',
    detailedDescription:
      'Liquid exposure can corrode internal connectors and motherboard tracks quickly. Bring the device in promptly for safe disassembly, ultrasonic cleaning, corrosion inspection and an honest assessment of repair feasibility.',
    symptoms: [
      'Phone dropped in water or exposed to rain',
      'Condensation visible under display or camera',
      'Touch, charging or audio failing after spill',
      'Device failing to power on after liquid exposure',
    ],
    bgImage: '/images/services/water-damage-bg.webp',
    heroThumb: '/images/services/water-damage-hero-thumb.webp',
    cardImage: '/images/services/water-damage-card.webp',
    ctaLabel: 'Enquire About Water Damage',
    whatsappServiceLabel: 'Water Damage Service',
    heroHotspot: { leftPct: 73.5, widthPct: 11.4 },
  },
  {
    id: 'motherboard-ic',
    slug: 'motherboard-ic',
    title: 'Motherboard & IC-Level Repair',
    shortTitle: 'Motherboard Repair',
    icon: 'cpu',
    accent: '#eab308',
    shortDescription:
      'Advanced motherboard diagnosis, component-level troubleshooting and IC-related repair work.',
    detailedDescription:
      'Using our Trinocular Microscope, SMD Rework Station and DC Power Supply, we perform careful board-level fault finding for dead phones, short circuits, charging ICs and power-management faults. Feasibility depends on technical diagnosis.',
    symptoms: [
      'Dead smartphone with no response to charger',
      'Short circuit or abnormal overheating',
      'Power IC, charging IC or network fault',
      'Repeated restarts linked to hardware faults',
    ],
    bgImage: '/images/services/motherboard-ic-bg.webp',
    heroThumb: '/images/services/motherboard-ic-hero-thumb.webp',
    cardImage: '/images/services/motherboard-ic-card.webp',
    ctaLabel: 'Enquire About Motherboard Repair',
    whatsappServiceLabel: 'Motherboard & IC-Level Repair',
    heroHotspot: { leftPct: 85.3, widthPct: 12.0 },
  },
];

export const FORM_SERVICE_OPTIONS = [
  'Display / Screen Replacement',
  'Battery Replacement',
  'Charging Port Repair',
  'Camera Repair',
  'Speaker / Microphone Repair',
  'Water Damage Service',
  'Software Issues & Unlock',
  'Motherboard / IC Level Repair',
  'Other Mobile Repairs',
] as const;

export const FORM_BRAND_OPTIONS = [
  'Samsung',
  'OnePlus',
  'Redmi / Xiaomi',
  'realme',
  'OPPO',
  'vivo',
  'Nokia',
  'Motorola',
  'Lenovo',
  'Other Brand',
] as const;
