import { BUSINESS } from '../data/business';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function getGeneralWhatsAppUrl(): string {
  return buildWhatsAppUrl(
    'Hello Sree RK Mobile Service, I would like to enquire about mobile repair services.'
  );
}

export function getServiceWhatsAppUrl(serviceName: string): string {
  const message = `Hello Sree RK Mobile Service,

I would like to enquire about ${serviceName}.

Mobile Brand:
Mobile Model:
Problem Description:

Please share the estimated repair cost and service availability.

Thank you.`;
  return buildWhatsAppUrl(message);
}

export interface EnquiryFormPayload {
  fullName: string;
  mobileNumber: string;
  brand: string;
  model: string;
  service: string;
  description: string;
  preferredContact?: 'Call' | 'WhatsApp';
}

export function getEnquiryFormWhatsAppUrl(data: EnquiryFormPayload): string {
  const lines = [
    'Hello Sree RK Mobile Service & Accessories,',
    '',
    'I would like to enquire about a mobile repair.',
    '',
    `Name: ${data.fullName.trim()}`,
    `Contact: ${data.mobileNumber.trim()}`,
    `Brand: ${data.brand || 'Not specified'}`,
    `Model: ${data.model.trim() || 'Not specified'}`,
    `Service Required: ${data.service || 'Not specified'}`,
    `Problem Description: ${data.description.trim() || 'Not specified'}`,
  ];

  if (data.preferredContact) {
    lines.push(`Preferred Contact Method: ${data.preferredContact}`);
  }

  lines.push('', 'Please contact me regarding the repair.');
  return buildWhatsAppUrl(lines.join('\n'));
}
