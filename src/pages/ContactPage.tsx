import {
  Phone,
  MessageCircle,
  MapPin,
  Navigation,
  Award,
  Calendar,
  Wallet,
  HeartHandshake,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { BUSINESS } from '../data/business';
import { CONTACT_FAQS } from '../data/faqs';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';
import { SEOHead } from '../components/seo/SEOHead';
import {
  buildBreadcrumbSchema,
  buildLocalBusinessSchema,
} from '../components/seo/schema';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { OptimizedImage } from '../components/common/OptimizedImage';
import { MapSection } from '../components/common/MapSection';
import { EnquiryForm } from '../components/common/EnquiryForm';
import { FaqAccordion } from '../components/common/FaqAccordion';
import { Reveal } from '../components/common/Reveal';
import './InnerPages.css';

const CONTACT_TRUST = [
  {
    icon: Award,
    title: 'Android Certified Technician',
    desc: 'Professional servicing by an Android-certified technician.',
  },
  {
    icon: Calendar,
    title: '5+ Years of Experience',
    desc: 'Experienced in handling different mobile repair requirements.',
  },
  {
    icon: Wallet,
    title: 'Budget-Friendly Costs',
    desc: 'Affordable repair pricing compared with similar services.',
  },
  {
    icon: HeartHandshake,
    title: 'Customer Satisfaction',
    desc: 'Trusted by many happy and satisfied customers.',
  },
];

export function ContactPage() {
  return (
    <>
      <SEOHead
        title="Sree RK Mobile Service & Accessories | Contact & Mobile Repair in Tagarapuvalasa"
        description="Contact Sree RK Mobile Service & Accessories in Tagarapuvalasa, Visakhapatnam. Get budget-friendly mobile repairs from an Android Certified Technician with 5+ years of experience. Call 9885951833."
        canonicalPath="/contact"
        jsonLd={[
          buildLocalBusinessSchema(),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact' },
          ]),
        ]}
      />

      {/* Section 1: Contact Hero */}
      <section className="inner-hero">
        <div className="container">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} onDark />
          <div className="inner-hero-grid">
            <div className="inner-hero-content">
              <span className="section-eyebrow" style={{ color: 'var(--yellow-400)' }}>
                Get In Touch
              </span>
              <h1>Need Mobile Repair Assistance?</h1>
              <p className="inner-hero-lead">
                Looking for reliable and budget-friendly mobile repair services? Get in touch with
                our Android Certified Technician for professional assistance and quick service.
              </p>
              <div className="inner-hero-highlights">
                <span className="hero-pill">
                  <Award size={14} aria-hidden="true" />
                  Android Certified Technician
                </span>
                <span className="hero-pill">
                  <Calendar size={14} aria-hidden="true" />
                  5+ Years Experience
                </span>
                <span className="hero-pill">
                  <Wallet size={14} aria-hidden="true" />
                  Budget-Friendly Costs
                </span>
                <span className="hero-pill">
                  <Clock size={14} aria-hidden="true" />
                  Fast Service Delivery
                </span>
              </div>
              <div className="inner-hero-ctas">
                <a href={BUSINESS.phoneHref} className="btn btn-yellow btn-lg">
                  <Phone size={18} aria-hidden="true" />
                  Call Now
                </a>
                <a
                  href={getGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp btn-lg"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  WhatsApp Us
                </a>
                <a
                  href={BUSINESS.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-light btn-lg"
                >
                  <Navigation size={18} aria-hidden="true" />
                  Get Directions
                </a>
              </div>
            </div>

            <div className="inner-hero-media">
              <div className="hero-photo-frame">
                <OptimizedImage
                  src="/images/services/screen-transformation.webp"
                  alt="Smartphone screen repair before and after transformation"
                  aspectRatio="385 / 345"
                  eager
                  dark
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Three Contact Information Cards */}
      <section className="section section-ice">
        <div className="container">
          <div className="contact-cards-grid">
            <Reveal>
              <article className="contact-info-card">
                <div className="contact-card-icon">
                  <Phone size={24} aria-hidden="true" />
                </div>
                <h2>Call Us Directly</h2>
                <div className="contact-highlight-value">{BUSINESS.phoneDisplay}</div>
                <p>
                  Speak with our technician regarding your mobile issues, service availability and
                  repair requirements.
                </p>
                <a href={BUSINESS.phoneHref} className="btn btn-primary btn-full">
                  <Phone size={16} aria-hidden="true" />
                  Call Now
                </a>
              </article>
            </Reveal>

            <Reveal delay={0.06}>
              <article className="contact-info-card">
                <div className="contact-card-icon green">
                  <MessageCircle size={24} aria-hidden="true" />
                </div>
                <h2>WhatsApp Enquiry</h2>
                <div className="contact-highlight-value" style={{ color: '#15803d' }}>
                  +91 {BUSINESS.phoneDisplay}
                </div>
                <p>
                  Send us your mobile model and repair problem. We will help you with the next
                  steps and estimated charges.
                </p>
                <a
                  href={getGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp btn-full"
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              </article>
            </Reveal>

            <Reveal delay={0.12}>
              <article className="contact-info-card">
                <div className="contact-card-icon amber">
                  <MapPin size={24} aria-hidden="true" />
                </div>
                <h2>Visit Our Store</h2>
                <div className="contact-highlight-value" style={{ fontSize: '0.98rem', color: 'var(--navy-900)' }}>
                  {BUSINESS.shortAddress}
                </div>
                <p>
                  Visit our shop in {BUSINESS.city} for professional mobile repair assistance at
                  budget-friendly prices.
                </p>
                <a
                  href={BUSINESS.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-yellow btn-full"
                >
                  <Navigation size={16} aria-hidden="true" />
                  Get Directions
                </a>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 3: Google Maps Location */}
      <MapSection
        heading="Find Our Mobile Service Center"
        description={`Visit ${BUSINESS.name} at ${BUSINESS.streetAddress}, ${BUSINESS.area}.`}
        surface="white"
      />

      {/* Section 4: Service Enquiry Form */}
      <section className="section section-lavender" id="enquiry-form">
        <div className="container">
          <div className="enquiry-split">
            <div className="enquiry-aside">
              <span className="section-eyebrow">Service Enquiry</span>
              <h2 className="section-title">Tell Us About Your Mobile Problem</h2>
              <p className="section-subtitle">
                Share your mobile details and repair requirements. Our technician can assist you
                with the appropriate service and next steps.
              </p>
              <ul className="enquiry-aside-points">
                <li>
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>Fill in required fields for a clear WhatsApp message.</span>
                </li>
                <li>
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>Choose whether you prefer a WhatsApp reply or a direct phone call.</span>
                </li>
                <li>
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>No website account or database storage — your message stays in WhatsApp.</span>
                </li>
              </ul>
            </div>

            <EnquiryForm idPrefix="contact-form" showPreferredContact />
          </div>
        </div>
      </section>

      {/* Section 5: Why Contact Sree RK? */}
      <section className="section section-white">
        <div className="container">
          <div className="section-heading centered">
            <span className="section-eyebrow">Why Contact Us</span>
            <h2 className="section-title">Why Contact Sree RK?</h2>
          </div>
          <div className="contact-trust-grid">
            {CONTACT_TRUST.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="contact-trust-card">
                  <div className="about-why-icon">
                    <Icon size={24} aria-hidden="true" />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 6: Frequently Asked Questions */}
      <section className="section section-ice">
        <div className="container-narrow">
          <div className="section-heading centered">
            <span className="section-eyebrow">FAQ</span>
            <h2 className="section-title">Frequently Asked Questions</h2>
          </div>
          <FaqAccordion items={CONTACT_FAQS} />
        </div>
      </section>

      {/* Section 7: Final CTA */}
      <section className="section final-cta-section">
        <div className="container">
          <div className="final-cta-box">
            <h2>Your Mobile Deserves Expert Care!</h2>
            <p>
              Get reliable mobile repair services at budget-friendly prices. Contact us today!
            </p>
            <div className="final-cta-buttons">
              <a href={BUSINESS.phoneHref} className="btn btn-yellow btn-lg">
                <Phone size={18} aria-hidden="true" />
                Call {BUSINESS.phoneDisplay}
              </a>
              <a
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-lg"
              >
                <MessageCircle size={18} aria-hidden="true" />
                WhatsApp Now
              </a>
              <a
                href={BUSINESS.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light btn-lg"
              >
                <Navigation size={18} aria-hidden="true" />
                Visit Our Shop
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
