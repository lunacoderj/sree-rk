export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  link?: {
    label: string;
    to: string;
  };
}

export const HOME_FAQS: FaqItem[] = [
  {
    id: 'home-faq-1',
    question: 'Do you repair all types of mobile phones?',
    answer:
      'Yes, we provide repair assistance for various smartphone brands and models, from common screen and battery replacements to advanced troubleshooting. Please enquire with your brand and model to confirm support.',
    link: { label: 'Explore all services', to: '/services' },
  },
  {
    id: 'home-faq-2',
    question: 'Is the technician a Certified Android Technician?',
    answer:
      'Yes, every repair at Sree RK Mobile Service & Accessories is handled by a Certified Android Technician focused on careful diagnostics and safe device handling.',
    link: { label: 'Learn more about us', to: '/about' },
  },
  {
    id: 'home-faq-3',
    question: 'How many years of experience does the technician have?',
    answer:
      'Our technician brings over 5 years of practical experience and has served many happy customers across Tagarapuvalasa and Visakhapatnam.',
  },
  {
    id: 'home-faq-4',
    question: 'Are the repair charges budget-friendly?',
    answer:
      'Yes! We keep all our services at budget-friendly prices without unnecessary expenses. We explain your estimated cost transparently after quick inspection before starting work.',
  },
  {
    id: 'home-faq-5',
    question: 'Can I see how each repair service is performed?',
    answer:
      'Yes! Every service has its own detailed guide page explaining symptoms, our exact step-by-step repair procedure, tools used and care tips.',
    link: { label: 'View step-by-step motherboard repair', to: '/services/motherboard-ic-level-repair' },
  },
  {
    id: 'home-faq-6',
    question: 'Which mobile brands do you service?',
    answer:
      'We service popular brands including Samsung, OnePlus, Redmi / Xiaomi, realme, OPPO, vivo, Nokia, Motorola, Lenovo and other smartphone models.',
  },
  {
    id: 'home-faq-7',
    question: 'Can I enquire through WhatsApp?',
    answer:
      'Yes. Click any WhatsApp enquiry button on this site to send your mobile brand, model and problem directly to 9885951833 before visiting the shop.',
    link: { label: 'Open enquiry form', to: '/contact' },
  },
  {
    id: 'home-faq-8',
    question: 'Where is your shop located?',
    answer:
      'We are located near Ganesh Theatre, Bheemili Road, Tagarapuvalasa – 531162, Visakhapatnam, Andhra Pradesh.',
    link: { label: 'Get directions & contact info', to: '/contact' },
  },
];

export const SERVICES_FAQS: FaqItem[] = [
  {
    id: 'svc-faq-1',
    question: 'Do you repair all types of mobile phones?',
    answer:
      'We provide repair services for various smartphone brands and models. Contact us on WhatsApp or phone to confirm support for your device.',
  },
  {
    id: 'svc-faq-2',
    question: 'Can I check how each repair service is done?',
    answer:
      'Yes! Click "How We Do It" on any service card to open its full step-by-step repair detail page.',
  },
  {
    id: 'svc-faq-3',
    question: 'Are your mobile repair charges budget-friendly?',
    answer:
      'Yes! We focus on honest, budget-friendly prices. Exact estimates depend on your device model and actual inspection findings.',
  },
  {
    id: 'svc-faq-4',
    question: 'How long does mobile repair take?',
    answer:
      'Repair time depends on the issue, device model, diagnostic complexity and spare-parts availability. We share an estimated timeframe after inspecting your device.',
  },
  {
    id: 'svc-faq-5',
    question: 'Do you repair motherboard problems?',
    answer:
      'Yes — we provide motherboard and IC-level repair using our trinocular microscope, DC power supply and SMD rework station.',
  },
  {
    id: 'svc-faq-6',
    question: 'Do you repair water-damaged phones?',
    answer:
      'Yes, water-damage inspection, ultrasonic cleaning and repair assessment are available. Bringing the phone in promptly improves recovery chances.',
  },
  {
    id: 'svc-faq-7',
    question: 'Is the technician Android-certified?',
    answer:
      'Yes! Our Certified Android Technician has 5+ years of experience and has served many happy customers.',
  },
  {
    id: 'svc-faq-8',
    question: 'Where is Sree RK Mobile Service located?',
    answer:
      'Ganesh Theatre, Bheemili Road, Tagarapuvalasa – 531162, Visakhapatnam, Andhra Pradesh.',
  },
];

export const CONTACT_FAQS: FaqItem[] = [
  {
    id: 'ct-faq-1',
    question: 'Where is Sree RK Mobile Service located?',
    answer:
      'We are located near Ganesh Theatre, Bheemili Road, Tagarapuvalasa – 531162, Visakhapatnam.',
  },
  {
    id: 'ct-faq-2',
    question: 'How can I enquire about mobile repairs?',
    answer:
      'Call 9885951833 directly or send your device details through WhatsApp using the enquiry form on this page.',
  },
  {
    id: 'ct-faq-3',
    question: 'Do you repair all mobile brands?',
    answer:
      'We provide repair services for different mobile brands and models. Contact us with your brand and model to check support.',
  },
  {
    id: 'ct-faq-4',
    question: 'Are repair charges budget-friendly?',
    answer:
      'Yes! We aim to keep all repairs at honest, budget-friendly prices based on the actual fault.',
  },
  {
    id: 'ct-faq-5',
    question: 'Can I enquire before visiting the shop?',
    answer:
      'Yes. Contact us through WhatsApp or phone to discuss your mobile issue before making a trip to the shop.',
  },
  {
    id: 'ct-faq-6',
    question: 'How long does mobile repair take?',
    answer:
      'Repair duration depends on the device and nature of the issue. Contact us for an estimated turnaround time.',
  },
  {
    id: 'ct-faq-7',
    question: 'Do you provide advanced mobile repairs?',
    answer:
      'Yes. We handle motherboard and IC-level repairs, ultrasonic water damage cleaning and more.',
  },
  {
    id: 'ct-faq-8',
    question: 'Is the technician certified?',
    answer:
      'Yes! Servicing is handled by a Certified Android Technician with 5+ years of experience and many happy customers.',
  },
];
