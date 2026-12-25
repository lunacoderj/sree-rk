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
    question: 'Is the technician Android-certified?',
    answer:
      'Yes, repairs at Sree RK Mobile Service & Accessories are handled by an Android-certified technician focused on careful diagnostics and safe device handling.',
    link: { label: 'Learn more about us', to: '/about' },
  },
  {
    id: 'home-faq-3',
    question: 'How many years of experience does the technician have?',
    answer:
      'Our technician brings over 5 years of practical experience handling everyday smartphone faults as well as component-level repair requirements.',
  },
  {
    id: 'home-faq-4',
    question: 'Are the repair charges budget-friendly?',
    answer:
      'We aim to offer reasonable, budget-friendly repair charges compared with typical servicing options. Final estimates depend on the device model, actual fault and spare-parts availability.',
  },
  {
    id: 'home-faq-5',
    question: 'Do you provide motherboard and IC-level repairs?',
    answer:
      'Yes. We perform motherboard diagnosis, SMD rework and IC-level troubleshooting using specialized equipment such as a trinocular microscope, DC power supply and rework station, subject to technical feasibility.',
    link: { label: 'View motherboard repair details', to: '/services#service-motherboard-ic' },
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
      'Yes. You can click any WhatsApp enquiry button on this site to send your mobile brand, model and problem directly to 9885951833 before visiting the shop.',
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
    question: 'Do you provide display replacement?',
    answer:
      'Yes, display inspection and replacement services are available for supported mobile models, subject to spare-parts availability.',
  },
  {
    id: 'svc-faq-3',
    question: 'Are your mobile repair charges affordable?',
    answer:
      'We aim to provide budget-friendly repair solutions. Charges depend on the device model and the actual repair requirement after inspection.',
  },
  {
    id: 'svc-faq-4',
    question: 'How long does mobile repair take?',
    answer:
      'Repair time depends on the nature of the issue, device model, diagnostic complexity and spare-parts availability. We share an estimated timeframe after inspecting your device.',
  },
  {
    id: 'svc-faq-5',
    question: 'Do you repair motherboard problems?',
    answer:
      'We provide motherboard and IC-level repair services, subject to technical diagnosis under our microscope and power testing setup.',
  },
  {
    id: 'svc-faq-6',
    question: 'Do you repair water-damaged phones?',
    answer:
      'Yes, water-damage inspection, ultrasonic cleaning and repair assessment are available. Bringing the phone in promptly improves diagnostic outcomes.',
  },
  {
    id: 'svc-faq-7',
    question: 'Can I enquire through WhatsApp?',
    answer:
      'Yes. Click Enquire Now on any service card to open WhatsApp with your selected service prefilled, or use our enquiry form below.',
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
      'We aim to provide reliable mobile repair services at affordable and reasonable prices based on the actual fault.',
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
      'Yes. We handle different repair requirements, including motherboard and IC-level repairs.',
  },
  {
    id: 'ct-faq-8',
    question: 'Is the technician certified?',
    answer:
      'The service is handled by an Android Certified Technician with more than five years of experience.',
  },
];
