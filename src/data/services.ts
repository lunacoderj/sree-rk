export interface ProcessStepDetail {
  step: string;
  title: string;
  detail: string;
}

export interface ServiceFaqDetail {
  question: string;
  answer: string;
}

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
  gradient: string;
  surfaceTint: string;
  shortDescription: string;
  detailedDescription: string;
  symptoms: string[];
  /** Authentic bright Indian WebP photograph */
  image: string;
  ctaLabel: string;
  whatsappServiceLabel: string;
  formOption: string;
  /** Step-by-step repair explanation shown on dedicated /services/:slug page */
  howWeDoIt: ProcessStepDetail[];
  /** IDs from EQUIPMENT in equipment.ts */
  toolsUsed: string[];
  careTips: string[];
  seoTitle: string;
  seoDescription: string;
  faqs: ServiceFaqDetail[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'display-screen',
    slug: 'display-screen-replacement',
    title: 'Display & Screen Replacement',
    shortTitle: 'Display Repair',
    icon: 'smartphone',
    accent: '#2563eb',
    gradient: 'linear-gradient(135deg, #2563eb 0%, #06b6d4 100%)',
    surfaceTint: '#eff6ff',
    shortDescription:
      'Cracked screens, touch problems, display lines, black screens and display-related faults.',
    detailedDescription:
      'Has your mobile screen cracked or stopped responding to touch? At Sree RK Mobile Service & Accessories, our Certified Android Technician inspects your display and touch flex carefully before recommending a clean, budget-friendly replacement tailored for your smartphone model.',
    symptoms: [
      'Broken or cracked display glass',
      'Touchscreen not responding or ghost touches',
      'Display lines, spots or flickering brightness',
      'Black or blank screen after a drop',
    ],
    image: '/images/services/display-screen.webp',
    ctaLabel: 'Enquire About Screen Repair',
    whatsappServiceLabel: 'Display / Screen Replacement',
    formOption: 'Display / Screen Replacement',
    howWeDoIt: [
      {
        step: '01',
        title: 'Visual & Touch Inspection',
        detail:
          'We inspect the cracked glass, LCD/AMOLED panel, frame alignment and motherboard display connector to confirm whether glass-only or full display replacement is needed.',
      },
      {
        step: '02',
        title: 'Safe Heating & Screen Separation',
        detail:
          'Using our temperature-controlled LCD Separator, we soften old adhesive gently so the damaged assembly is lifted without stressing the mid-frame or internal cables.',
      },
      {
        step: '03',
        title: 'Frame Cleaning & Dust Removal',
        detail:
          'Old adhesive residue, tiny glass splinters and dust are thoroughly cleaned from the chassis bezel so the replacement display sits perfectly flush.',
      },
      {
        step: '04',
        title: 'Pre-Install Dry Testing',
        detail:
          'Before bonding, we test the new screen for uniform colors, full brightness range, smooth multi-touch accuracy and proximity sensor alignment.',
      },
      {
        step: '05',
        title: 'Precision Bonding & Alignment',
        detail:
          'The display is sealed securely with proper mobile-grade adhesive and held evenly with soft clamps for a durable, clean finish.',
      },
      {
        step: '06',
        title: 'Final Quality Check',
        detail:
          'We re-test touch, earpiece audio, fingerprint sensor compatibility (where applicable) and camera clarity before handing your phone back.',
      },
    ],
    toolsUsed: ['lcd-separator', 'dc-power-supply', 'trinocular-microscope'],
    careTips: [
      'Avoid pressing hard on cracked glass to protect internal LCD layers and your fingers.',
      'Back up important photos before visiting if the screen is still partially visible.',
      'After replacement, add a good tempered glass guard and protective case for extra safety.',
    ],
    seoTitle: 'Mobile Display & Screen Replacement in Tagarapuvalasa | Sree RK',
    seoDescription:
      'Step-by-step display and screen replacement in Tagarapuvalasa by a Certified Android Technician with 5+ years experience. Budget-friendly prices. Call 9885951833.',
    faqs: [
      {
        question: 'Are your display replacement charges budget-friendly?',
        answer:
          'Yes! We always offer budget-friendly prices with no hidden surprises. Because display panels vary by brand and model, we share your exact estimate after quick inspection before starting work.',
      },
      {
        question: 'Will my data stay safe during screen replacement?',
        answer:
          'Screen replacement is a hardware service and typically does not affect personal data. Still, backing up important files beforehand is always good practice.',
      },
    ],
  },
  {
    id: 'battery-replacement',
    slug: 'battery-replacement',
    title: 'Battery Replacement',
    shortTitle: 'Battery Repair',
    icon: 'battery-charging',
    accent: '#059669',
    gradient: 'linear-gradient(135deg, #10b981 0%, #0d9488 100%)',
    surfaceTint: '#ecfdf5',
    shortDescription:
      'Battery draining quickly, swelling, charging retention problems and sudden shutdown faults.',
    detailedDescription:
      'Struggling to get through the day on one charge? Our Certified Android Technician tests battery health, current draw and charging behavior using diagnostic equipment so you only replace the battery when genuinely needed — always at budget-friendly prices.',
    symptoms: [
      'Battery draining quickly during normal use',
      'Swollen or bulging back panel warning signs',
      'Phone shutting down before reaching zero percent',
      'Slow charging or inaccurate battery percentage jumps',
    ],
    image: '/images/services/battery.webp',
    ctaLabel: 'Enquire About Battery Repair',
    whatsappServiceLabel: 'Battery Replacement',
    formOption: 'Battery Replacement',
    howWeDoIt: [
      {
        step: '01',
        title: 'Power & Current Draw Test',
        detail:
          'We verify with our DC Power Supply whether rapid drain is caused by an aging battery cell or an internal power leak on the motherboard.',
      },
      {
        step: '02',
        title: 'Safe Back Panel Opening',
        detail:
          'The rear cover is carefully opened with gentle heat and non-metallic pry tools so internal NFC coils, fingerprint flex cables and glass remain intact.',
      },
      {
        step: '03',
        title: 'Power Disconnect & Old Battery Removal',
        detail:
          'We isolate the battery connector first for electrical safety, then carefully release the adhesive pull-tabs to lift the old cell without bending or puncturing.',
      },
      {
        step: '04',
        title: 'Compatible Battery Installation',
        detail:
          'A fresh compatible battery is seated cleanly with proper insulation strips, and the connector is locked firmly onto the mainboard.',
      },
      {
        step: '05',
        title: 'Charging & Load Verification',
        detail:
          'We check stable charging current, safe temperature behavior and discharge stability before sealing the back cover cleanly.',
      },
    ],
    toolsUsed: ['dc-power-supply', 'lcd-separator'],
    careTips: [
      'If your back cover is lifting or looks swollen, stop charging immediately and visit our shop.',
      'Use a reliable branded charger adapter and cable to extend new battery lifespan.',
      'Avoid leaving your smartphone on hot surfaces or inside parked vehicles in summer.',
    ],
    seoTitle: 'Mobile Battery Replacement in Tagarapuvalasa | Sree RK',
    seoDescription:
      'Safe smartphone battery replacement in Tagarapuvalasa, Visakhapatnam. Certified Android Technician with 5+ years experience. Budget-friendly prices.',
    faqs: [
      {
        question: 'How do I know if it is the battery or charging port?',
        answer:
          'We test both charging current and battery voltage before replacing any part, saving you unnecessary expense.',
      },
      {
        question: 'How much does a battery replacement cost?',
        answer:
          'We provide budget-friendly prices tailored to your phone brand and model. Enquire on WhatsApp with your model name for a quick estimate.',
      },
    ],
  },
  {
    id: 'charging-port',
    slug: 'charging-port-repair',
    title: 'Charging Port Repair',
    shortTitle: 'Charging Repair',
    icon: 'plug-zap',
    accent: '#d97706',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #ea580c 100%)',
    surfaceTint: '#fffbeb',
    shortDescription:
      'Loose charging connections, slow charging, charging interruptions and USB-C port faults.',
    detailedDescription:
      'A loose or worn charging connector disrupts your entire day. We inspect the port for lint blockage, bent pins or damaged solder joints — offering cleaning, micro-soldering or sub-board replacement at honest, budget-friendly prices.',
    symptoms: [
      'Phone not charging when cable is plugged in',
      'Loose fit or charging only at a certain angle',
      'Repeated connect/disconnect notifications',
      'Very slow charging or PC data transfer failure',
    ],
    image: '/images/services/charging-port.webp',
    ctaLabel: 'Enquire About Charging Repair',
    whatsappServiceLabel: 'Charging Port Repair',
    formOption: 'Charging Port Repair',
    howWeDoIt: [
      {
        step: '01',
        title: 'Port Inspection Under Magnification',
        detail:
          'We inspect the USB-C or micro-USB port under our microscope for compacted dust, lint, moisture corrosion or damaged inner pins.',
      },
      {
        step: '02',
        title: 'Cable & Sub-Board Diagnostics',
        detail:
          'We test current flow with a DC meter to verify whether a deep clean solves the issue or if the connector/charging sub-board needs replacement.',
      },
      {
        step: '03',
        title: 'Disassembly & ESD Protection',
        detail:
          'The lower module is carefully opened on an anti-static mat, protecting microphone seals, antenna cables and speaker housing.',
      },
      {
        step: '04',
        title: 'Precision Soldering or Sub-Board Fit',
        detail:
          'Using our temperature-controlled SMD Rework Station, we cleanly replace the faulty charging connector or install a compatible sub-board.',
      },
      {
        step: '05',
        title: 'Fast-Charge & Mic Re-Test',
        detail:
          'Because the primary microphone sits on the same sub-board, we test both solid cable grip, charging stability and clear call audio before delivery.',
      },
    ],
    toolsUsed: ['smd-rework-station', 'trinocular-microscope', 'dc-power-supply'],
    careTips: [
      'Do not poke pins or safety needles inside the charging port — this easily bends delicate contacts.',
      'Avoid using your phone heavily while plugged in to reduce cable strain on the port.',
    ],
    seoTitle: 'Mobile Charging Port Repair in Tagarapuvalasa | Sree RK',
    seoDescription:
      'Expert USB-C & charging port repair in Tagarapuvalasa by a Certified Android Technician. Micro-soldering & budget-friendly prices. Call 9885951833.',
    faqs: [
      {
        question: 'Can a loose charging port sometimes just be dust?',
        answer:
          'Yes! Lint often packs tightly inside the port over months. We inspect it first under magnification before recommending any part replacement.',
      },
    ],
  },
  {
    id: 'camera-repair',
    slug: 'camera-repair',
    title: 'Camera Repair',
    shortTitle: 'Camera Repair',
    icon: 'camera',
    accent: '#7c3aed',
    gradient: 'linear-gradient(135deg, #7c3aed 0%, #c026d3 100%)',
    surfaceTint: '#f5f3ff',
    shortDescription:
      'Blurry photos, focusing failures, cracked camera glass, black camera screen and lens faults.',
    detailedDescription:
      'Capture clear memories again. Whether your camera lens glass is scratched or the front/rear module fails to open or focus, we diagnose the hardware cleanly and recommend budget-friendly repair options for supported smartphone models.',
    symptoms: [
      'Camera app crashes or shows a black screen',
      'Blurry images, haze or dark dust spots',
      'Autofocus shaking or refusing to lock on',
      'Cracked rear camera protective glass',
    ],
    image: '/images/services/camera.webp',
    ctaLabel: 'Enquire About Camera Repair',
    whatsappServiceLabel: 'Camera Repair',
    formOption: 'Camera Repair',
    howWeDoIt: [
      {
        step: '01',
        title: 'Sensor, Lens & Software Check',
        detail:
          'We verify whether the issue is camera app software, scratched outer glass or an internal camera module / optical stabilization fault.',
      },
      {
        step: '02',
        title: 'Dust-Free Disassembly',
        detail:
          'Working carefully to keep the sensor spotless, we isolate the battery and access the affected front or rear camera module.',
      },
      {
        step: '03',
        title: 'Lens Glass or Module Replacement',
        detail:
          'Cracked lens glass is removed shard-by-shard without scratching the sensor, or the faulty camera module is swapped cleanly with a compatible unit.',
      },
      {
        step: '04',
        title: 'Connector & Board Inspection',
        detail:
          'Under our Trinocular Microscope, we check fine FPC connector pins for bends or corrosion that can cause blank camera feeds.',
      },
      {
        step: '05',
        title: 'Photo, Video & Focus Testing',
        detail:
          'We test close-up macro focus, wide-angle lens, flash sync, portrait blur and front selfie clarity before completing the repair.',
      },
    ],
    toolsUsed: ['trinocular-microscope', 'lcd-separator'],
    careTips: [
      'If outer camera glass cracks, place clear tape gently over it temporarily to keep dust off the camera sensor.',
      'Avoid wiping exposed camera lenses with rough cloth or liquids.',
    ],
    seoTitle: 'Mobile Camera Repair in Tagarapuvalasa | Sree RK',
    seoDescription:
      'Smartphone front & rear camera repair and lens glass replacement in Tagarapuvalasa. Certified Android Technician, budget-friendly prices.',
    faqs: [
      {
        question: 'If only the outer lens glass is broken, must I replace the whole camera?',
        answer:
          'Not always! If the underlying camera sensor still focuses cleanly, replacing just the outer lens glass can be a very budget-friendly fix.',
      },
    ],
  },
  {
    id: 'speaker-mic',
    slug: 'speaker-microphone-repair',
    title: 'Speaker & Microphone Repair',
    shortTitle: 'Speaker & Mic',
    icon: 'volume-2',
    accent: '#0891b2',
    gradient: 'linear-gradient(135deg, #06b6d4 0%, #2563eb 100%)',
    surfaceTint: '#ecfeff',
    shortDescription:
      'Low sound, no audio, crackling speakers, microphone faults and call-hearing issues.',
    detailedDescription:
      'Clear calling and rich audio matter every single day. We inspect the full audio path — ear speaker mesh, loudspeaker driver, microphone flex and audio connector — for clean, budget-friendly repairs.',
    symptoms: [
      'Low, muffled, crackling or no ringtone sound',
      'Callers cannot hear your voice clearly',
      'Earpiece volume faint during phone calls',
      'Voice notes or videos recording with static',
    ],
    image: '/images/services/speaker-mic.webp',
    ctaLabel: 'Enquire About Audio Repair',
    whatsappServiceLabel: 'Speaker & Microphone Repair',
    formOption: 'Speaker / Microphone Repair',
    howWeDoIt: [
      {
        step: '01',
        title: 'Multi-Channel Audio Testing',
        detail:
          'We test loudspeaker, earpiece, primary mic, secondary noise-cancellation mic and Bluetooth audio independently to pinpoint the exact faulty part.',
      },
      {
        step: '02',
        title: 'Mesh & Grille Deep Cleaning',
        detail:
          'Fine pocket dust and lint are carefully brushed out of acoustic meshes using soft anti-static brushes — many low-volume problems clear up right here.',
      },
      {
        step: '03',
        title: 'Module Disassembly & Contact Check',
        detail:
          'We open the housing safely and inspect spring contacts, moisture marks and sub-board audio pathways under magnification.',
      },
      {
        step: '04',
        title: 'Component Replacement',
        detail:
          'When a speaker driver or microphone is permanently damaged, we fit a clean compatible replacement or perform precise board-level soldering.',
      },
      {
        step: '05',
        title: 'Call Clarity & Playback Test',
        detail:
          'We test real voice recording playback and speaker clarity across volume levels before final handover.',
      },
    ],
    toolsUsed: ['trinocular-microscope', 'smd-rework-station'],
    careTips: [
      'Keep speakers dry during rain or splashes; moisture quickly muffles speaker diaphragms.',
      'Avoid using compressed air directly at full pressure into microphone holes.',
    ],
    seoTitle: 'Mobile Speaker & Microphone Repair in Tagarapuvalasa | Sree RK',
    seoDescription:
      'Fix low sound, crackling speaker or mic issues in Tagarapuvalasa. Certified Android Technician with 5+ years experience. Budget-friendly prices.',
    faqs: [
      {
        question: 'My earpiece sounds very quiet — is replacement always needed?',
        answer:
          'Many times, fine dust blocks the speaker mesh. We inspect and clean carefully before recommending any replacement part.',
      },
    ],
  },
  {
    id: 'software-unlock',
    slug: 'software-unlock-services',
    title: 'Software & Unlock Services',
    shortTitle: 'Software & Unlock',
    icon: 'settings',
    accent: '#4f46e5',
    gradient: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
    surfaceTint: '#eef2ff',
    shortDescription:
      'OS troubleshooting, boot loops, hanging problems and supported unlocking with ownership verification.',
    detailedDescription:
      'Our Certified Android Technician handles software hangs, boot-logo freezes, failed updates, firmware recovery and supported unlocking services strictly with proper ownership verification — transparently and at budget-friendly prices.',
    symptoms: [
      'Phone stuck on brand logo or boot loop',
      'Frequent restarts, freezes or app crashes',
      'Operating system errors after software updates',
      'Supported unlocking (with ownership verification)',
    ],
    image: '/images/services/software-unlock.webp',
    ctaLabel: 'Enquire About Software Service',
    whatsappServiceLabel: 'Software & Unlock Services',
    formOption: 'Software Issues & Unlock',
    howWeDoIt: [
      {
        step: '01',
        title: 'Ownership & Diagnostic Check',
        detail:
          'We verify device symptoms and, for unlocking requests, confirm legitimate ownership before performing any reset or unlock procedure.',
      },
      {
        step: '02',
        title: 'Software vs Hardware Separation',
        detail:
          'We check whether boot loops or crashes stem from corrupted OS files, full storage or underlying battery/storage hardware issues.',
      },
      {
        step: '03',
        title: 'Safe Firmware & OS Troubleshooting',
        detail:
          'We run safe cache clearing, system repair or official firmware flashing suited specifically to your exact model variant.',
      },
      {
        step: '04',
        title: 'Data & Privacy Guidance',
        detail:
          'Whenever a reset or firmware reload may erase personal data, we clearly inform you and seek your approval beforehand.',
      },
      {
        step: '05',
        title: 'Post-Service Stability Test',
        detail:
          'We verify smooth boot, Wi-Fi, mobile network, calling, camera launch and app stability before delivery.',
      },
    ],
    toolsUsed: ['dc-power-supply'],
    careTips: [
      'Keep at least 15–20% storage free so Android system updates install smoothly.',
      'Please bring proof of ownership if requesting any supported device unlock service.',
    ],
    seoTitle: 'Android Software & Unlock Services in Tagarapuvalasa | Sree RK',
    seoDescription:
      'Android software troubleshooting, boot loop repair and supported unlocking (with ownership verification) in Tagarapuvalasa. Budget-friendly prices.',
    faqs: [
      {
        question: 'Is ownership proof required for unlocking services?',
        answer:
          'Yes. We strictly follow safe practices and provide supported unlocking only after appropriate ownership verification.',
      },
    ],
  },
  {
    id: 'water-damage',
    slug: 'water-damage-service',
    title: 'Water Damage Service',
    shortTitle: 'Water Damage',
    icon: 'droplet',
    accent: '#0284c7',
    gradient: 'linear-gradient(135deg, #0ea5e9 0%, #2563eb 100%)',
    surfaceTint: '#e0f2fe',
    shortDescription:
      'Prompt inspection, ultrasonic board cleaning and corrosion assessment for liquid-damaged phones.',
    detailedDescription:
      'Time matters most after water or rain exposure. Bring your phone in quickly (turned off!) for safe internal disassembly, ultrasonic board cleaning, drying and honest repair assessment at budget-friendly prices.',
    symptoms: [
      'Phone dropped in water, tea or heavy rain',
      'Mist or condensation under camera or display',
      'Touch, charging or sound failing after spill',
      'Device will not switch on after liquid contact',
    ],
    image: '/images/services/water-damage.webp',
    ctaLabel: 'Enquire About Water Damage',
    whatsappServiceLabel: 'Water Damage Service',
    formOption: 'Water Damage Service',
    howWeDoIt: [
      {
        step: '01',
        title: 'Immediate Power Isolation',
        detail:
          'We open the phone right away and disconnect the battery to halt electrolysis and stop corrosion from spreading across delicate copper tracks.',
      },
      {
        step: '02',
        title: 'Microscopic Corrosion Inspection',
        detail:
          'Under our Trinocular Microscope, we map every affected connector, IC shield and sub-board area showing liquid residue or oxidation.',
      },
      {
        step: '03',
        title: 'Ultrasonic Deep Cleaning',
        detail:
          'The motherboard is cleaned carefully using our Ultrasonic Cleaner and electronics-safe solution to dissolve mineral deposits and flux oxidation.',
      },
      {
        step: '04',
        title: 'Controlled Drying & Short Check',
        detail:
          'After gentle drying, we test resistance and power rails using our DC Power Supply to detect any damaged or shorted components.',
      },
      {
        step: '05',
        title: 'Transparent Estimate & Full Test',
        detail:
          'We inform you honestly about what is working and what parts (if any) need replacement — proceeding only after your approval.',
      },
    ],
    toolsUsed: ['ultrasonic-cleaner', 'trinocular-microscope', 'dc-power-supply', 'smd-rework-station'],
    careTips: [
      'Turn the phone OFF immediately — do NOT plug in a charger or shake it hard.',
      'Skip rice bags! Rice dust gets inside ports while internal corrosion keeps spreading.',
      'Visit our Tagarapuvalasa shop as early as possible for the best recovery chance.',
    ],
    seoTitle: 'Water Damaged Mobile Repair in Tagarapuvalasa | Sree RK',
    seoDescription:
      'Emergency water damage inspection and ultrasonic board cleaning in Tagarapuvalasa. Certified Android Technician, budget-friendly prices.',
    faqs: [
      {
        question: 'Can every water-damaged phone be saved?',
        answer:
          'Recovery depends on how quickly the device is brought in, the type of liquid and whether it was powered on while wet. We inspect carefully and give you an honest assessment first.',
      },
    ],
  },
  {
    id: 'motherboard-ic',
    slug: 'motherboard-ic-level-repair',
    title: 'Motherboard & IC-Level Repair',
    shortTitle: 'Motherboard Repair',
    icon: 'cpu',
    accent: '#e11d48',
    gradient: 'linear-gradient(135deg, #f43f5e 0%, #f59e0b 100%)',
    surfaceTint: '#fff1f2',
    shortDescription:
      'Advanced motherboard diagnosis, micro-soldering, short-circuit isolation and IC-level repairs.',
    detailedDescription:
      'When others say a dead phone cannot be repaired, precision board-level diagnostics often find the real culprit. Equipped with our Trinocular Microscope, SMD Rework Station and DC Power Supply, we handle complex IC-level servicing carefully and affordably.',
    symptoms: [
      'Dead smartphone with no response to charger',
      'Abnormal overheating or rapid battery short',
      'Power IC, charging IC, audio IC or network fault',
      'Repeated restarts linked to board-level failure',
    ],
    image: '/images/services/motherboard-ic.webp',
    ctaLabel: 'Enquire About Motherboard Repair',
    whatsappServiceLabel: 'Motherboard & IC-Level Repair',
    formOption: 'Motherboard / IC Level Repair',
    howWeDoIt: [
      {
        step: '01',
        title: 'DC Power Signature Analysis',
        detail:
          'We connect the mainboard to our regulated DC Power Supply to read boot current behavior and identify primary or secondary short circuits.',
      },
      {
        step: '02',
        title: 'Microscopic Track Inspection',
        detail:
          'Every suspect power rail, filter coil, capacitor and IC solder pad is inspected closely under our Trinocular Microscope.',
      },
      {
        step: '03',
        title: 'Fault Isolation & Customer Update',
        detail:
          'Once we pinpoint the damaged IC or broken line, we explain the repair feasibility and share a budget-friendly estimate for your approval.',
      },
      {
        step: '04',
        title: 'Precision SMD Rework',
        detail:
          'Using controlled temperature and airflow on our SMD Rework Station, the faulty component is removed, pads are cleaned, and a compatible IC is soldered cleanly.',
      },
      {
        step: '05',
        title: 'Stability & Burn-In Testing',
        detail:
          'We test boot-up, charging stability, heat behavior, network signal, Wi-Fi and core sensors thoroughly before handover.',
      },
    ],
    toolsUsed: ['trinocular-microscope', 'smd-rework-station', 'dc-power-supply', 'ultrasonic-cleaner'],
    careTips: [
      'Please avoid repeated DIY heating or opening attempts on a dead phone — intact pads improve repair success.',
      'Tell our technician if the phone was dropped, wet or serviced previously.',
    ],
    seoTitle: 'Mobile Motherboard & IC Repair in Tagarapuvalasa | Sree RK',
    seoDescription:
      'Advanced motherboard & IC-level mobile repair in Tagarapuvalasa using trinocular microscope & SMD station. Certified Android Technician, budget-friendly prices.',
    faqs: [
      {
        question: 'Is data always preserved during motherboard repair?',
        answer:
          'We aim to preserve data whenever technically possible, though board or storage IC damage carries inherent risks. We discuss specifics with you after diagnosis.',
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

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
